"""Backend form kontak: FastAPI + MariaDB (PyMySQL).

Kontrak API (dipakai frontend):
  POST /api/contact  {name, email, message}  ->  {"ok": true}
  Error              ->  {"detail": "<pesan string>"}
"""
import logging
import os
import re
import time
from contextlib import asynccontextmanager

import pymysql
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel

log = logging.getLogger("contact-api")

# Default zero-config: koneksi lewat unix socket di dalam container.
# Set DB_HOST (dan DB_PORT) bila ingin memakai database eksternal.
DB_HOST = os.getenv("DB_HOST")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_SOCKET = os.getenv("DB_SOCKET", "/run/mysqld/mysqld.sock")
DB_USER = os.getenv("DB_USER", "portfolio")
DB_PASSWORD = os.getenv("DB_PASSWORD", "portfolio_pass")
DB_NAME = os.getenv("DB_NAME", "portfolio")

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def connect() -> pymysql.connections.Connection:
    common = dict(
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        charset="utf8mb4",
        autocommit=True,
        connect_timeout=5,
    )
    if DB_HOST:
        return pymysql.connect(host=DB_HOST, port=DB_PORT, **common)
    return pymysql.connect(unix_socket=DB_SOCKET, **common)


@asynccontextmanager
async def lifespan(_: FastAPI):
    # MariaDB dan API start bersamaan; tunggu sampai database siap menerima koneksi.
    for attempt in range(1, 61):
        try:
            connect().close()
            log.info("Terhubung ke database (percobaan %d)", attempt)
            break
        except pymysql.MySQLError:
            time.sleep(1)
    else:
        log.error("Database belum siap setelah 60 detik; API tetap berjalan.")
    yield


app = FastAPI(title="Portfolio Contact API", docs_url=None, redoc_url=None, lifespan=lifespan)


class ContactIn(BaseModel):
    name: str
    email: str
    message: str


@app.exception_handler(RequestValidationError)
async def validation_handler(_: Request, __: RequestValidationError):
    # detail selalu string agar mudah ditampilkan oleh frontend.
    return JSONResponse(status_code=400, content={"detail": "Data tidak valid."})


@app.post("/api/contact")
def create_contact(body: ContactIn):
    name, email, message = body.name.strip(), body.email.strip(), body.message.strip()
    if not name or len(name) > 100:
        raise HTTPException(400, "Nama wajib diisi (maksimal 100 karakter).")
    if len(email) > 254 or not EMAIL_RE.match(email):
        raise HTTPException(400, "Format email tidak valid.")
    if not 10 <= len(message) <= 2000:
        raise HTTPException(400, "Pesan harus 10–2000 karakter.")

    try:
        conn = connect()
        try:
            with conn.cursor() as cur:
                # Query berparameter: mencegah SQL injection.
                cur.execute(
                    "INSERT INTO contacts (name, email, message) VALUES (%s, %s, %s)",
                    (name, email, message),
                )
        finally:
            conn.close()
    except pymysql.MySQLError:
        log.exception("Gagal menyimpan pesan kontak")
        raise HTTPException(503, "Database belum siap. Coba lagi sebentar lagi.")
    return {"ok": True}


@app.get("/api/health")
def health():
    try:
        conn = connect()
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT 1")
        finally:
            conn.close()
    except pymysql.MySQLError:
        raise HTTPException(503, "Database tidak tersedia.")
    return {"status": "ok"}
