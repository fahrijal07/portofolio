# =====================================================================
#  SATU IMAGE: Next.js (web) + FastAPI (backend) + MariaDB (database)
# =====================================================================

# ---- Tahap 1: build frontend Next.js ----
FROM node:22-bookworm-slim AS web
WORKDIR /src
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# ---- Tahap 2: image akhir ----
FROM python:3.12-slim-bookworm
ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

# MariaDB server + supervisor (pengelola banyak proses dalam satu container)
RUN apt-get update \
 && apt-get install -y --no-install-recommends mariadb-server supervisor \
 && rm -rf /var/lib/apt/lists/*

# Runtime Node.js (hanya binary; hasil build Next.js berbentuk "standalone")
COPY --from=web /usr/local/bin/node /usr/local/bin/node

# User non-root untuk web & API
RUN useradd -r -u 10001 -s /usr/sbin/nologin app

# Backend FastAPI
WORKDIR /app/backend
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/main.py .

# Frontend (hasil build)
COPY --from=web /src/.next/standalone /app/web
COPY --from=web /src/.next/static /app/web/.next/static
COPY --from=web /src/public /app/web/public
RUN mkdir -p /app/web/.next/cache && chown -R app:app /app/web/.next/cache

# Database: konfigurasi + inisialisasi skema SAAT BUILD (embedded)
COPY docker/mariadb.cnf /etc/mysql/mariadb.conf.d/99-portfolio.cnf
COPY db/schema.sql /docker/schema.sql
COPY docker/init-db.sh /docker/init-db.sh
RUN sh /docker/init-db.sh

COPY docker/supervisord.conf /etc/supervisord.conf

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/api/health', timeout=3)"

CMD ["supervisord", "-c", "/etc/supervisord.conf"]
