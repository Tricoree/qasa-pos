# Pengujian: Stok Masuk dan Bahan Terbuang

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Stok, cari Tepung bumbu, klik Masuk | Form stok masuk tampil | Stok sekarang 2.880 gram | Lolos |
| 2 | Isi 1.000 gram, total Rp20.000, keterangan | Preview stok setelah simpan | "Stok setelah disimpan: 3.880 gram", "Rp20 per gram" | Lolos |
| 3 | Simpan | Stok bertambah | Stok 3.880 gram, modal Rp20/gram | Lolos |
| 4 | Klik Terbuang, isi 80 gram + keterangan | Stok berkurang | Stok 3.800 gram | Lolos |
| 5 | Buka Riwayat Stok | Masuk dan terbuang tercatat | Masuk +1.000 gram, Terbuang -80 gram, oleh Bayu | Lolos |

## Screenshot

**Halaman stok**

![Halaman stok](screenshot/bayu/03-01-halaman-stok-bahan-baku.jpg)

**Form stok masuk**

![Form stok masuk](screenshot/bayu/03-02-form-stok-masuk.jpg)

**Stok masuk berhasil**

![Stok masuk berhasil](screenshot/bayu/03-03-stok-masuk-berhasil.jpg)

**Form terbuang**

![Form terbuang](screenshot/bayu/03-04-form-bahan-terbuang.jpg)

**Terbuang berhasil**

![Terbuang berhasil](screenshot/bayu/03-05-bahan-terbuang-berhasil.jpg)

**Riwayat stok**

![Riwayat stok](screenshot/bayu/03-06-riwayat-stok-masuk-terbuang-opname.jpg)

## Catatan / Bug

- Tidak ada bug. Uji jumlah terbuang melebihi stok ada di 24-validasi-input.md.
