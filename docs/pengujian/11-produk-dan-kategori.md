# Pengujian: Produk dan Kategori

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka Produk, klik Kategori | Daftar kategori tampil | Makanan, Minuman, Snack | Lolos |
| 2 | Tambah kategori UJI-Dessert | Kategori bertambah | UJI-Dessert muncul di daftar | Lolos |
| 3 | Ganti nama jadi UJI-Dessert Manis | Nama tersimpan | Tersimpan (terlihat di dialog hapus) | Lolos |
| 4 | Hapus kategori | Ada konfirmasi, lalu terhapus | Dialog "Hapus kategori?", lalu "Kategori UJI-Dessert Manis dihapus" | Lolos |
| 5 | Tambah menu UJI-Pisang Goreng Rp10.000, SKU UJI-001, dengan resep | Menu tersimpan | "Menu ditambahkan" | Lolos |
| 6 | Cari "UJI" | Menu ditemukan | UJI-Pisang Goreng tampil | Lolos |
| 7 | Edit harga jadi Rp12.000 | Harga berubah | "Menu diperbarui", harga Rp12.000 | Lolos |
| 8 | Matikan "Tampil di kasir" | Status disembunyikan | Status "Disembunyikan" | Lolos |
| 9 | Cari "UJI" di halaman Kasir | Menu tidak muncul di kasir | "Produk tidak ditemukan" | Lolos |

## Screenshot

**Halaman produk**

![Halaman produk](screenshot/bayu/01-01-halaman-produk.jpg)

**Kelola kategori**

![Kelola kategori](screenshot/bayu/01-02-kelola-kategori.jpg)

**Kategori ditambah**

![Kategori ditambah](screenshot/bayu/01-03-kategori-baru-ditambah.jpg)

**Ganti nama**

![Ganti nama](screenshot/bayu/01-04-kategori-ganti-nama.jpg)

**Konfirmasi hapus**

![Konfirmasi hapus](screenshot/bayu/01-05-konfirmasi-hapus-kategori.jpg)

**Kategori dihapus**

![Kategori dihapus](screenshot/bayu/01-06-kategori-dihapus.jpg)

**Form tambah menu**

![Form tambah menu](screenshot/bayu/01-07-form-tambah-menu.jpg)

**Isi form**

![Isi form](screenshot/bayu/01-08-isi-form-menu-baru.jpg)

**Menu ditambahkan**

![Menu ditambahkan](screenshot/bayu/01-09-menu-ditambahkan.jpg)

**Cari menu**

![Cari menu](screenshot/bayu/01-10-cari-menu-ditemukan.jpg)

**Edit harga**

![Edit harga](screenshot/bayu/01-11-edit-harga-menu-12000.jpg)

**Harga diperbarui**

![Harga diperbarui](screenshot/bayu/01-12-harga-menu-diperbarui.jpg)

**Nonaktifkan**

![Nonaktifkan](screenshot/bayu/01-13-nonaktifkan-tampil-di-kasir.jpg)

**Disembunyikan**

![Disembunyikan](screenshot/bayu/01-14-menu-status-disembunyikan.jpg)

**Tidak muncul di kasir**

![Tidak muncul di kasir](screenshot/bayu/01-15-menu-nonaktif-tidak-muncul-di-kasir.jpg)

## Catatan / Bug

- Tidak ada bug.
- Nama kategori tersimpan saat kursor keluar dari kolom (tanpa tombol simpan khusus).
