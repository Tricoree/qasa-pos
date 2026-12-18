# Pengujian: Potong Bahan Saat Penjualan

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Lihat stok porsi UJI-Pisang Goreng | 3.750 g / 50 g = 75 porsi | Stok 75 | Lolos |
| 2 | Jual 2 porsi, bayar tunai Rp50.000 | Transaksi berhasil, porsi jadi 73 | Struk #0001 total Rp24.000, kembali Rp26.000; stok di kasir jadi 73 | Lolos |
| 3 | Buka Riwayat Stok | Bahan terpotong sesuai resep x 2 | Tepung bumbu -100 gram, Minyak goreng -40 ml, keterangan #0001 | Lolos |

## Screenshot

**Sebelum jual**

![Sebelum jual](screenshot/bayu/05-01-sebelum-jual-porsi-tersedia-75.jpg)

**Keranjang 2 porsi**

![Keranjang 2 porsi](screenshot/bayu/05-02-keranjang-2-porsi.jpg)

**Pembayaran**

![Pembayaran](screenshot/bayu/05-03-pembayaran-tunai-kembalian.jpg)

**Transaksi berhasil, stok 73**

![Transaksi berhasil, stok 73](screenshot/bayu/05-04-transaksi-berhasil-stok-jadi-73.jpg)

**Bahan terpotong**

![Bahan terpotong](screenshot/bayu/05-05-bahan-terpotong-otomatis-sesuai-resep.jpg)

## Catatan / Bug

- Tidak ada bug.
