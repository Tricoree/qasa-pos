# Pengujian: Tutup Kas dan Selisih

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Klik Tutup kas | Ringkasan kas tampil | Modal Rp100.000, penjualan tunai +Rp216.000, pengembalian -Rp116.000, seharusnya Rp200.000, non-tunai Rp29.200 | Lolos |
| 2 | Isi uang di laci Rp195.000 | Selisih tampil, catatan wajib | "Kurang Rp5.000", muncul kolom "Catatan selisih (wajib)", tombol Tutup Kas nonaktif | Lolos |
| 3 | Isi catatan selisih | Tombol Tutup Kas aktif | Tombol aktif | Lolos |
| 4 | Klik Tutup Kas | Kas tertutup dengan selisih | "Kas ditutup dengan selisih Rp -5.000", panel berubah jadi form Buka kas | Lolos |
| 5 | Buka Laporan, Riwayat kas | Sesi tercatat lengkap | Dibuka 09 Des (Abel), ditutup 19 Des 03.17 (Bima), seharusnya Rp200.000, di laci Rp195.000, selisih -Rp5.000, catatan | Lolos |

## Screenshot

**Dialog tutup kas**

![Dialog tutup kas](screenshot/bima/07-01-dialog-tutup-kas-uang-seharusnya.jpg)

**Selisih, catatan wajib**

![Selisih, catatan wajib](screenshot/bima/07-02-selisih-kurang-5000-catatan-wajib-tombol-nonaktif.jpg)

**Catatan diisi**

![Catatan diisi](screenshot/bima/07-03-catatan-diisi-tombol-tutup-kas-aktif.jpg)

**Kas ditutup**

![Kas ditutup](screenshot/bima/07-04-kas-ditutup-dengan-selisih.jpg)

**Riwayat kas di laporan**

![Riwayat kas di laporan](screenshot/bima/07-05-laporan-riwayat-kas-selisih-dan-catatan.jpg)

## Catatan / Bug

- Tidak ada bug.
