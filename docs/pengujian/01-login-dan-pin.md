# Pengujian: Login & PIN Karyawan

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka http://localhost:5173 lalu login akun perangkat | Masuk ke layar "Siapa yang bertugas?" | Muncul pilihan Abel (Pemilik), Bima (Manajer), Bayu (Kasir) | Lolos |
| 2 | Pilih Bima, masukkan PIN salah 1x | Ditolak dengan sisa percobaan | "PIN salah. Sisa 4 percobaan" | Lolos |
| 3 | Masukkan PIN salah sampai 4x | Sisa percobaan berkurang | "PIN salah. Sisa 1 percobaan" | Lolos |
| 4 | Masukkan PIN salah ke-5 | PIN terkunci 5 menit | "PIN salah 5 kali. PIN Bima dikunci 5 menit." | Lolos |
| 5 | Setelah lebih dari 5 menit, masukkan PIN benar | Berhasil masuk sebagai Bima | Masuk, pojok kiri bawah tertulis Bima - Manajer | Lolos |
| 6 | Buka Pengaturan, Log aktivitas, filter Karyawan & akun | Kejadian PIN terkunci tercatat | Tercatat "PIN dikunci, salah 5 kali Bima" pukul 02.59 | Lolos |

## Screenshot

**Halaman login**

![Halaman login](screenshot/bima/01-01-halaman-login.jpg)

**Pilih karyawan**

![Pilih karyawan](screenshot/bima/01-02-pilih-karyawan.jpg)

**PIN salah, sisa 4**

![PIN salah, sisa 4](screenshot/bima/01-03-pin-salah-1x-sisa-4.jpg)

**PIN salah, sisa 1**

![PIN salah, sisa 1](screenshot/bima/01-04-pin-salah-4x-sisa-1.jpg)

**PIN terkunci 5 menit**

![PIN terkunci 5 menit](screenshot/bima/01-05-pin-salah-5x-terkunci-5-menit.jpg)

**PIN benar, berhasil masuk**

![PIN benar, berhasil masuk](screenshot/bima/01-06-pin-benar-bima-berhasil-masuk-manajer.jpg)

**Log PIN dikunci**

![Log PIN dikunci](screenshot/bima/01-07-log-pin-dikunci-tercatat.jpg)

## Catatan / Bug

- Tidak ada bug. Semua skenario lolos.
