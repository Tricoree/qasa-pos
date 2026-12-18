# Pengujian: Upload Foto Produk

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Edit UJI-Pisang Goreng, upload foto JPG | Preview foto tampil | Preview tampil | Lolos |
| 2 | Klik Simpan Menu | Foto tersimpan | Gagal: "new row violates row-level security policy" | Gagal |
| 3 | Setelah perbaikan: upload foto lagi dan simpan | Foto tersimpan dan tampil di tabel | "Menu diperbarui", thumbnail foto tampil | Lolos |

## Screenshot

**Preview foto**

![Preview foto](screenshot/bayu/09-01-upload-foto-produk-preview.jpg)

**BUG: upload gagal**

![BUG: upload gagal](screenshot/bayu/09-02-BUG-upload-foto-gagal-row-level-security.jpg)

**Setelah perbaikan**

![Setelah perbaikan](screenshot/bayu/09-03-SETELAH-PERBAIKAN-upload-foto-berhasil.jpg)

## Catatan / Bug

- BUG (langkah 2): upload ditolak Supabase Storage karena kode memakai upsert: true, yang butuh izin SELECT/UPDATE di storage.
- Sudah diperbaiki di commit 1e22de2 (Produk.tsx: upsert: false, nama file sudah unik). Dites ulang di langkah 3: lolos.
