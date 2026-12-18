# Pengujian: Mode Gelap dan Tampilan HP

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Klik ikon bulan di header | Tema gelap aktif | Laporan, Kasir, Produk tampil gelap dan tetap terbaca | Lolos |
| 2 | Kecilkan jendela Chrome ke sekitar 600px | Tampilan menyesuaikan layar kecil | Header (Ganti Shift) dan tabel terpotong di kanan | Gagal |
| 3 | Lihat panel transaksi kasir di layar kecil | Panel pindah ke bawah | Panel pindah ke bawah, sedikit terpotong di kanan | Gagal |
| 4 | Kembali ke mode terang | Tema terang aktif | Tema terang | Lolos |
| 5 | Setelah perbaikan: cek Produk dan Kasir di ~600px | Tidak ada yang terpotong | Header turun ke baris baru, tabel bisa digeser di dalam kotaknya | Lolos |

## Screenshot

**Mode gelap laporan**

![Mode gelap laporan](screenshot/bayu/10-01-mode-gelap-laporan.jpg)

**Mode gelap kasir**

![Mode gelap kasir](screenshot/bayu/10-02-mode-gelap-kasir.jpg)

**Mode gelap produk**

![Mode gelap produk](screenshot/bayu/10-03-mode-gelap-produk.jpg)

**BUG: header terpotong**

![BUG: header terpotong](screenshot/bayu/10-04-tampilan-hp-606px-produk-header-terpotong.jpg)

**Kasir layar kecil**

![Kasir layar kecil](screenshot/bayu/10-05-tampilan-hp-kasir-atas.jpg)

**Panel transaksi**

![Panel transaksi](screenshot/bayu/10-06-tampilan-hp-kasir-panel-transaksi.jpg)

**Mode terang layar kecil**

![Mode terang layar kecil](screenshot/bayu/10-07-tampilan-hp-mode-terang.jpg)

**Setelah perbaikan: produk**

![Setelah perbaikan: produk](screenshot/bayu/10-08-SETELAH-PERBAIKAN-tampilan-hp-produk-rapi.jpg)

**Setelah perbaikan: kasir**

![Setelah perbaikan: kasir](screenshot/bayu/10-09-SETELAH-PERBAIKAN-tampilan-hp-kasir-rapi.jpg)

## Catatan / Bug

- BUG (langkah 2-3): di lebar kecil isi melebar keluar layar karena aturan "layar pendek" menimpa aturan layar sempit.
- Sudah diperbaiki di commit e0c5553 (index.css). Dites ulang di langkah 5: lolos.
- Lebar terkecil yang bisa dibuat Chrome di laptop adalah ~600px, bukan lebar HP sungguhan (~360-400px). Sebaiknya dicek juga di HP asli lewat qasa-pos.vercel.app.
