# Portofolio — Muhammad Fahri Rijal (Next.js)

Next.js 15 (App Router) + TypeScript + Framer Motion, bergaya Liquid Glass iOS 26.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Aset yang perlu disalin dari proyek lama

```
public/assets/CV-Muhammad-Fahri-Rijal.pdf
public/assets/projects/astaguna.jpeg
public/assets/projects/pengingat-tugas.jpeg
public/assets/projects/monify.jpeg
public/assets/projects/adebi.jpeg
public/assets/projects/kai-access.jpeg
```
Jika gambar proyek belum ada, kartu menampilkan gradien dengan inisial sebagai cadangan.
Foto profil: taruh di `public/assets/` lalu isi `profile.photo` di `lib/data.ts`.

## Mengubah konten

Semua teks (profil, skill, proyek, pengalaman) ada di `lib/data.ts`.

## Satu image: web + backend + MariaDB (UAS Cloud Computing)

Satu container menjalankan tiga proses lewat supervisord: MariaDB, FastAPI, Next.js.
Skema database (`db/schema.sql`) dimuat **saat build**, jadi database dan tabel `contacts`
sudah ada di dalam image. MariaDB tidak membuka port; hanya diakses lewat unix socket.

Alur data: browser -> Next.js `/api/contact` -> FastAPI `/api/contact` -> MariaDB `contacts`.

### Build dan uji lokal

```bash
docker build -t fahri-portfolio .
docker run -d --name portfolio -p 8080:3000 fahri-portfolio
# buka http://localhost:8080, kirim form, lalu:
docker exec portfolio mariadb -e "SELECT * FROM portfolio.contacts"
```

### Push ke Docker Hub (WAJIB multi-arsitektur)

Jika kamu memakai Mac Apple Silicon (arm64) tetapi komputer dosen amd64 (atau sebaliknya),
image satu arsitektur akan gagal dengan "exec format error". Bangun untuk keduanya:

```bash
docker login
docker buildx create --use          # sekali saja
docker buildx build --platform linux/amd64,linux/arm64 \
  -t USERNAME/fahri-portfolio:latest --push .
```

Pastikan repositori `USERNAME/fahri-portfolio` di Docker Hub berstatus **Public**.

### Uji di lingkungan bersih (wajib sebelum dikumpulkan)

```bash
docker rm -f portfolio; docker rmi USERNAME/fahri-portfolio:latest   # hapus salinan lokal
docker pull USERNAME/fahri-portfolio:latest
docker run -d --name portfolio -p 8080:3000 USERNAME/fahri-portfolio:latest
docker ps                    # tunggu status "healthy" (sekitar 20-40 detik)
```

Data tersimpan di dalam container. Agar bertahan setelah `docker rm`, tambahkan
`-v portfolio-data:/var/lib/mysql` saat pertama kali `docker run`.

### Push otomatis (opsional)

`.github/workflows/docker-publish.yml` mem-build dan push image multi-arsitektur setiap push ke `main`.
Tambahkan secret repo `DOCKERHUB_USERNAME` dan `DOCKERHUB_TOKEN`.

## Struktur

- `app/` — layout, halaman, CSS global, API route
- `components/` — Navbar/Tab bar, Hero, Skills, Projects, Experience, Contact, Sheet, Toast, dll.
- `hooks/` — specular highlight, scrollspy, media query
- `lib/data.ts` — seluruh konten
- `backend/` — API kontak (FastAPI + PyMySQL)
- `db/schema.sql` — skema MariaDB; `docker/` — konfigurasi MariaDB, init-db, supervisord
- `Dockerfile` — satu image berisi semuanya
