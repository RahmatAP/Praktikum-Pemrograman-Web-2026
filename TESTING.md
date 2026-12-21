# Laporan Black-Box Testing: Portal Praktikum Web

## Lingkungan Pengujian
- **Simulasi:** otomatis dengan Playwright (Chromium) pada production build, memakai database tiruan.
- **Lokal + TiDB:** manual oleh pemilik proyek di laptop (Windows), database TiDB Cloud.

## Hasil Pengujian

| ID | Fitur | Jenis | Skenario | Hasil yang diharapkan | Hasil aktual | Diuji di | Status |
|---|---|---|---|---|---|---|---|
| TC-01 | Registrasi | Positif | Daftar dengan data yang valid | Akun tersimpan, pindah ke halaman login | Sesuai harapan | Simulasi, Lokal + TiDB | PASS |
| TC-02 | Registrasi | Negatif | Nama hanya berisi spasi | Ditolak: "Nama wajib diisi" | Sesuai harapan | Simulasi | PASS |
| TC-03 | Registrasi | Negatif | Email yang sudah terdaftar | Ditolak: "Email sudah terdaftar." | Sesuai harapan | Simulasi | PASS |
| TC-04 | Login | Positif | Email dan password benar | Masuk ke dashboard | Sesuai harapan | Simulasi, Lokal + TiDB | PASS |
| TC-05 | Login | Negatif | Password salah | Ditolak: "Email atau password salah." | Sesuai harapan | Simulasi | PASS |
| TC-06 | Profil | Positif | Membuka profil tanpa NIM | Data tampil, NIM "Belum diisi" | Sesuai harapan | Simulasi | PASS |
| TC-07 | Logout | Positif | Menekan Logout, lalu membuka dashboard | Dialihkan ke login | Sesuai harapan | Simulasi | PASS |
| TC-08 | Proteksi halaman | Negatif | Membuka `/dashboard` tanpa login | Dialihkan ke login | Sesuai harapan | Simulasi | PASS |
| TC-09 | Keamanan sesi | Negatif | Cookie sesi palsu (`role: Admin`) | Ditolak tanpa error server | Sesuai harapan | Simulasi | PASS |
| TC-10 | Keamanan sesi | Negatif | Sesi kedaluwarsa | Dialihkan ke login | Sesuai harapan | Simulasi | PASS |

## Ringkasan
10 skenario, 10 PASS, 0 FAIL. Pengujian pada website online (Vercel) **belum dilakukan**.
