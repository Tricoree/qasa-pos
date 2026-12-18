# Pengujian: Resep dan HPP

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Isi resep UJI-Pisang Goreng: Tepung bumbu 50 gram | Biaya bahan dihitung | Rp1.000 (50 x Rp20) | Lolos |
| 2 | Tambah Minyak goreng 20 ml | Biaya bahan dihitung | Rp360 | Lolos |
| 3 | Lihat HPP dan margin dengan harga Rp10.000 | HPP Rp1.360, laba Rp8.640, margin 86% | HPP Rp1.360, laba Rp8.640, margin 86% (hijau) | Lolos |
| 4 | Lihat tabel menu | HPP, margin, stok porsi tampil | HPP Rp1.360, margin 86%, stok 57 porsi (tepung 2.880 g / 50 g) | Lolos |
| 5 | Setelah harga diubah jadi Rp12.000 | Margin naik | Margin 89% | Lolos |

## Screenshot

**Resep dan HPP**

![Resep dan HPP](screenshot/bayu/02-01-resep-per-porsi-hpp-margin.jpg)

**Tabel menu**

![Tabel menu](screenshot/bayu/02-02-tabel-menu-hpp-margin-stok-porsi.jpg)

**Margin setelah harga Rp12.000**

![Margin setelah harga Rp12.000](screenshot/bayu/01-12-harga-menu-diperbarui.jpg)

## Catatan / Bug

- Tidak ada bug. Perhitungan HPP dan margin sesuai hitungan manual.
