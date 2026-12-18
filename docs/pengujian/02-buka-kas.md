# Pengujian: Buka Kas

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Setelah kas ditutup, klik menu Ayam Geprek di kasir | Ditolak karena kas belum dibuka | Muncul "Buka kas dulu sebelum berjualan", panel kanan berisi form Buka kas | Lolos |
| 2 | Pilih modal awal Rp100.000 | Kolom modal terisi 100000 | Kolom terisi 100000, tombol Buka Kas aktif | Lolos |
| 3 | Klik "Buka Kas & Mulai Jualan" | Kas terbuka atas nama Bima | "Kas dibuka. Selamat bertugas!", label "Kas dibuka 03.17 · Bima" | Lolos |

## Screenshot

**Jualan sebelum buka kas ditolak**

![Jualan sebelum buka kas ditolak](screenshot/bima/02-01-jualan-sebelum-buka-kas-ditolak.jpg)

**Isi modal awal**

![Isi modal awal](screenshot/bima/02-02-isi-modal-awal-100rb.jpg)

**Kas dibuka**

![Kas dibuka](screenshot/bima/02-03-kas-dibuka-oleh-bima.jpg)

## Catatan / Bug

- Tidak ada bug.
- Kas sebelumnya (dibuka Abel 9 Des) ditutup dulu di pengujian no. 7 supaya bisa menguji buka kas.
