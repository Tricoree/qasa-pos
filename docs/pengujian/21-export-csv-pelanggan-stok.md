# Pengujian: Export CSV Pelanggan dan Stok

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Halaman Pelanggan, klik Export CSV | File CSV terunduh | "2 pelanggan diexport", file terunduh ke Downloads | Lolos |
| 2 | Halaman Stok, tab Bahan Baku, Export CSV | File CSV bahan terunduh | "16 bahan diexport" | Lolos |
| 3 | Tab Riwayat Stok, Export CSV | File CSV riwayat terunduh | "90 catatan riwayat diexport" | Lolos |
| 4 | Buka ketiga file di Excel / Google Sheets | Kolom terpisah rapi, angka bisa dijumlah | Belum dicek | Belum diuji |

## Screenshot

**Export pelanggan**

![Export pelanggan](screenshot/bima/11-01-export-csv-pelanggan-berhasil.jpg)

**Export bahan baku**

![Export bahan baku](screenshot/bima/11-02-export-csv-stok-bahan-baku.jpg)

**Export riwayat stok**

![Export riwayat stok](screenshot/bima/11-03-export-csv-riwayat-stok.jpg)

## Catatan / Bug

- Langkah 4 perlu dicek manual: buka file CSV di folder Downloads dengan Excel/Google Sheets, lalu tambahkan screenshot-nya di sini.
