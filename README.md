# Portal Praktikum Web

Aplikasi web untuk mahasiswa praktikum: registrasi, login, dashboard, profil, dan logout. Halaman dashboard dan profil hanya bisa dibuka setelah login.

**Live Demo (Vercel):** (https://sistem-login-praktikum.vercel.app/)

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions) |
| UI | React 19, Tailwind CSS 4, Lucide React |
| Bahasa | TypeScript |
| Database | TiDB Cloud (kompatibel MySQL) |
| ORM | Prisma 6 |
| Keamanan | bcryptjs (hash password), jose (sesi bertanda tangan), Zod (validasi) |

## Instalasi Lokal

Prasyarat: Node.js 20.9 atau lebih baru, Git, dan akun TiDB Cloud.

1. Clone repositori dan masuk ke foldernya:
   ```powershell
   git clone https://github.com/USERNAME/portal-praktikum-web.git
   cd portal-praktikum-web
   ```
2. Buat database di SQL Editor TiDB Cloud:
   ```sql
   CREATE DATABASE portal_praktikum;
   ```
3. Buat file environment:
   ```powershell
   Copy-Item .env.example .env.local
   ```
4. Isi `.env.local`:
   - `DATABASE_URL`: data dari tombol **Connect** di TiDB Cloud, diakhiri `?sslaccept=strict`.
   - `SESSION_SECRET`: hasil perintah `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
   - `APP_NAME`: nama aplikasi.
5. Instal dependensi dan buat tabel:
   ```powershell
   npm install
   npm run db:deploy
   ```
6. Jalankan aplikasi, lalu buka http://localhost:3000:
   ```powershell
   npm run dev
   ```

## Deployment ke Vercel

1. Impor repositori GitHub di Vercel.
2. Isi Environment Variables: `DATABASE_URL`, `SESSION_SECRET`, `APP_NAME`.
3. Deploy. Build Command bawaan (`npm run build`) sudah menjalankan `prisma generate`.

## Pengujian

Lihat [TESTING.md](TESTING.md).

## Batasan

Belum ada fitur lupa password.
