# Pengujian: Export CSV Transaksi

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Transaksi, rentang 1-19 Des, filter Selesai | Jumlah di tabel | Kartu "Transaksi selesai: 9" | Lolos |
| 2 | Export CSV | Jumlah baris sama dengan tabel | "9 transaksi diexport" | Lolos |
| 3 | Filter Batal, Export CSV | Jumlah baris sama dengan tabel | 4 baris di tabel, "4 transaksi diexport" | Lolos |
| 4 | Buka file di Excel / Google Sheets | Kolom rapi, jumlah baris sama | Belum dicek | Belum diuji |

## Screenshot

**Export selesai**

![Export selesai](screenshot/bayu/11-01-export-csv-transaksi-selesai-9-sama-dengan-tabel.jpg)

**Export batal**

![Export batal](screenshot/bayu/11-02-export-csv-transaksi-batal-4.jpg)

## Catatan / Bug

- Langkah 4 perlu dicek manual di Excel/Google Sheets.
