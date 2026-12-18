# Pengujian: Modul Pelanggan

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Tambah pelanggan UJI-Pelanggan Bima, HP +62 812 0000 0002, catatan | Pelanggan tersimpan | "Pelanggan ditambahkan", nomor dirapikan jadi +6281200000002 | Lolos |
| 2 | Edit nama jadi "UJI-Pelanggan Bima (edit)" | Nama berubah | "Data pelanggan diperbarui" | Lolos |
| 3 | Tambah pelanggan lain dengan nomor 0812-0000-0002 (nomor sama, format 08) | Ditolak karena nomor sudah terdaftar | Diterima, jadi ada 2 pelanggan dengan nomor yang sama | Gagal |
| 4 | Cari pakai nomor HP "0812000000" | Pelanggan dengan nomor itu tampil | Tampil 2 pelanggan | Lolos |
| 5 | Cari pakai nama "Format" | Pelanggan yang cocok tampil | Tampil UJI-Format HP Lain | Lolos |
| 6 | Hapus pelanggan UJI-Format HP Lain | Ada konfirmasi, lalu terhapus | Dialog konfirmasi, "Pelanggan dihapus" | Lolos |
| 7 | Pilih UJI-Pelanggan Satu di kasir lalu bayar | Nama pelanggan tercetak di struk | Struk #0003 mencantumkan pelanggan UJI-Pelanggan Satu | Lolos |
| 8 | Setelah perbaikan: tambah pelanggan dengan +62 812 0000 0001 | Ditolak karena sama dengan 081200000001 | "Nomor 081200000001 sudah terdaftar atas nama UJI-Pelanggan Satu" | Lolos |

## Screenshot

**Form tambah**

![Form tambah](screenshot/bima/08-01-form-tambah-pelanggan.jpg)

**Ditambahkan**

![Ditambahkan](screenshot/bima/08-02-pelanggan-ditambahkan.jpg)

**Edit**

![Edit](screenshot/bima/08-03-edit-nama-pelanggan.jpg)

**Diperbarui**

![Diperbarui](screenshot/bima/08-04-pelanggan-diperbarui.jpg)

**Pelanggan di struk**

![Pelanggan di struk](screenshot/bima/08-05-pelanggan-dipilih-di-kasir-tercetak-di-struk.jpg)

**BUG: nomor sama lolos**

![BUG: nomor sama lolos](screenshot/bima/08-06-BUG-nomor-sama-format-62-dan-08-lolos-dobel.jpg)

**Cari by nomor HP**

![Cari by nomor HP](screenshot/bima/08-07-cari-pelanggan-by-nomor-hp.jpg)

**Cari by nama**

![Cari by nama](screenshot/bima/08-08-cari-pelanggan-by-nama.jpg)

**Konfirmasi hapus**

![Konfirmasi hapus](screenshot/bima/08-09-konfirmasi-hapus-pelanggan.jpg)

**Dihapus**

![Dihapus](screenshot/bima/08-10-pelanggan-dihapus.jpg)

**Setelah perbaikan**

![Setelah perbaikan](screenshot/bima/08-11-SETELAH-PERBAIKAN-nomor-62-terdeteksi-dobel.jpg)

## Catatan / Bug

- BUG (langkah 3): nomor yang sama dengan format +62 dan 08 dianggap berbeda, sehingga cek nomor dobel lolos.
- Sudah diperbaiki di commit 1e22de2 (Pelanggan.tsx: nomor +62/62 diubah ke 0 sebelum disimpan). Dites ulang di langkah 8: lolos.
- Data lama yang terlanjur tersimpan dengan +62 (UJI-Pelanggan Bima) tidak ikut berubah.
