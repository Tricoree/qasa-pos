# Pengujian: Hak Akses Karyawan

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka Pengaturan, Karyawan & Hak Akses | Daftar karyawan dan hak aksesnya tampil | Abel, Bima, Bayu: semua "Semua akses" | Lolos |
| 2 | Edit Bayu, matikan "Kelola pelanggan" dan "Memberi diskon", simpan | Izin Bayu berkurang | "Data Bayu diperbarui"; chip izin Bayu tanpa Pelanggan dan Diskon | Lolos |
| 3 | Ganti shift, Bayu masuk | Menu Pelanggan tidak tampil | Menu Pelanggan hilang dari sidebar | Lolos |
| 4 | Bayu menambah item di kasir | Tombol Tambah diskon tidak ada | Baris Diskon tanpa tombol "Tambah diskon" | Lolos |
| 5 | Kembalikan izin Bayu seperti semula | Bayu kembali Semua akses | "Data Bayu diperbarui", Semua akses | Lolos |

## Screenshot

**Daftar karyawan**

![Daftar karyawan](screenshot/bima/09-01-daftar-karyawan-dan-hak-akses.jpg)

**Matikan 2 izin**

![Matikan 2 izin](screenshot/bima/09-02-matikan-izin-pelanggan-dan-diskon-bayu.jpg)

**Tersimpan**

![Tersimpan](screenshot/bima/09-03-hak-akses-bayu-tersimpan.jpg)

**Menu Pelanggan hilang**

![Menu Pelanggan hilang](screenshot/bima/09-04-bayu-masuk-menu-pelanggan-hilang.jpg)

**Tombol diskon hilang**

![Tombol diskon hilang](screenshot/bima/09-05-bayu-tombol-diskon-hilang-di-kasir.jpg)

**Dikembalikan**

![Dikembalikan](screenshot/bima/09-06-hak-akses-bayu-dikembalikan-semua-akses.jpg)

## Catatan / Bug

- Tidak ada bug.
