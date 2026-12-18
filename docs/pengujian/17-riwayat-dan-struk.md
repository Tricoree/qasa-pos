# Pengujian: Riwayat Transaksi dan Struk

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka Transaksi | Transaksi hari ini tampil | Tampil transaksi 19 Des | Lolos |
| 2 | Klik transaksi | Struk lengkap tampil | Detail #0001 dengan tombol Batalkan dan Cetak Ulang | Lolos |
| 3 | Filter Batal | Hanya transaksi batal | Hanya status Batal | Lolos |
| 4 | Ubah rentang 1-19 Des | Transaksi sebulan tampil | Tampil transaksi 9-19 Des | Lolos |
| 5 | Cari "0002" | Transaksi nomor itu tampil | 2 transaksi #0002 (tanggal berbeda) | Lolos |
| 6 | Cari "Meja 5" | Transaksi meja 5 tampil | Tidak ditemukan (pencarian meja harus pakai angka saja) | Gagal |
| 7 | Klik Cetak Ulang | Dialog print struk terbuka | Tidak dicoba (dialog print browser) | Belum diuji |

## Screenshot

**Riwayat hari ini**

![Riwayat hari ini](screenshot/bayu/07-01-riwayat-transaksi-hari-ini.jpg)

**Detail struk**

![Detail struk](screenshot/bayu/07-02-detail-struk-dan-tombol-cetak-ulang.jpg)

**Filter batal**

![Filter batal](screenshot/bayu/07-03-filter-status-batal.jpg)

**Filter tanggal**

![Filter tanggal](screenshot/bayu/07-04-filter-rentang-tanggal-1-19-des.jpg)

**Cari Meja 5**

![Cari Meja 5](screenshot/bayu/07-05-catatan-cari-teks-Meja-5-tidak-ketemu.jpg)

**Cari 0002**

![Cari 0002](screenshot/bayu/07-06-cari-nomor-transaksi-0002.jpg)

## Catatan / Bug

- Catatan kecil (langkah 6): teks "Meja 5" seperti yang tampil di tabel tidak ketemu saat dicari.
- Langkah 7 perlu dites manual: klik Cetak Ulang lalu screenshot dialog print-nya.
