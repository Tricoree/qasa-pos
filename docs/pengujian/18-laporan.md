# Pengujian: Laporan dan Export CSV

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka Laporan, 7 hari | Ringkasan dan grafik tampil | Penjualan bersih Rp25.000, laba kotor Rp9.580, 1 transaksi | Lolos |
| 2 | Pilih Bulan ini | Data sebulan tampil | Penjualan bersih Rp94.000, laba kotor Rp36.670, 5 transaksi, 4 dibatalkan (sebelum transaksi Bima) | Lolos |
| 3 | Scroll ke bawah | Menu terlaris, per karyawan, metode, riwayat kas tampil | Semua bagian tampil | Lolos |
| 4 | Klik Export CSV | File laporan terunduh | "13 transaksi diexport" (9 selesai + 4 batal, periode bulan ini) | Lolos |
| 5 | Buka file di Excel / Google Sheets | Kolom rapi | Belum dicek | Belum diuji |

## Screenshot

**Laporan 7 hari**

![Laporan 7 hari](screenshot/bayu/08-01-laporan-7-hari.jpg)

**Laporan bulan ini**

![Laporan bulan ini](screenshot/bayu/08-02-laporan-bulan-ini-ringkasan-grafik.jpg)

**Terlaris, per karyawan, metode, riwayat kas**

![Terlaris, per karyawan, metode, riwayat kas](screenshot/bayu/08-03-menu-terlaris-per-karyawan-metode-riwayat-kas.jpg)

**Export CSV**

![Export CSV](screenshot/bayu/08-04-export-csv-laporan-bulan-ini.jpg)

## Catatan / Bug

- Catatan kecil: di "Penjualan per karyawan" ada baris "- (3 trx)", yaitu transaksi lama sebelum fitur karyawan ada.
- Langkah 5 perlu dicek manual di Excel/Google Sheets.
