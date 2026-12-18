# Pengujian: Validasi Input

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Tambah kategori bernama "Makanan" (sudah ada) | Ditolak dengan pesan jelas | "Kategori "Makanan" sudah ada" | Lolos |
| 2 | Simpan menu dengan nama kosong | Ditolak | "Nama menu wajib diisi" | Lolos |
| 3 | Simpan menu dengan harga 0 | Ditolak | "Harga jual wajib diisi" | Lolos |
| 4 | Simpan menu dengan harga -5000 | Ditolak dengan pesan yang sesuai | Ditolak, tapi pesannya "Harga jual wajib diisi" dan margin tampil 100% hijau | Gagal |
| 5 | Bahan terbuang 5.000 gram (stok 3.880) | Ditolak | "Jumlah terbuang melebihi stok (sisa 3880 gram)" | Lolos |
| 6 | Tambah pelanggan dengan nomor HP yang sudah ada | Ditolak | "Nomor 081200000001 sudah terdaftar atas nama UJI-Pelanggan Satu" | Lolos |
| 7 | Setelah perbaikan: harga -5000 | Pesan sesuai, margin tidak menyesatkan | "Harga jual harus lebih dari 0", margin 0% | Lolos |

## Screenshot

**Kategori kembar**

![Kategori kembar](screenshot/bayu/12-01-validasi-nama-kategori-kembar-ditolak.jpg)

**Nama kosong**

![Nama kosong](screenshot/bayu/12-02-validasi-nama-menu-kosong-ditolak.jpg)

**Harga 0**

![Harga 0](screenshot/bayu/12-03-validasi-harga-0-ditolak.jpg)

**BUG: harga minus**

![BUG: harga minus](screenshot/bayu/12-04-validasi-harga-minus-ditolak-catatan-margin-100persen.jpg)

**Terbuang melebihi stok**

![Terbuang melebihi stok](screenshot/bayu/12-05-validasi-terbuang-melebihi-stok-ditolak.jpg)

**Nomor HP dobel**

![Nomor HP dobel](screenshot/bayu/12-06-validasi-nomor-hp-dobel-ditolak.jpg)

**Setelah perbaikan**

![Setelah perbaikan](screenshot/bayu/12-07-SETELAH-PERBAIKAN-harga-minus-pesan-jelas-margin-0.jpg)

## Catatan / Bug

- BUG (langkah 4): harga minus memang ditolak, tapi pesannya tidak tepat dan preview margin menampilkan 100%.
- Sudah diperbaiki di commit 1e22de2 (Produk.tsx). Dites ulang di langkah 7: lolos.
- Kasus nomor HP sama dengan format +62 dan 08 dibahas di 08-pelanggan.md (juga sudah diperbaiki).
