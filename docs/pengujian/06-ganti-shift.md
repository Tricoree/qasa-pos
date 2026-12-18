# Pengujian: Ganti Shift

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Bayu bertugas, lalu ganti shift ke Bima | Bima masuk, kas tetap terbuka | Bima masuk; label tetap "Kas dibuka 23.01 · Abel" | Lolos |
| 2 | Klik Ganti Shift di kanan atas | Kembali ke layar pilih karyawan, tanpa menutup kas | Muncul "Siapa yang bertugas?" | Lolos |
| 3 | Bayu masuk lagi dengan PIN | Kas yang dibuka Bima tetap terbuka | Label "Kas dibuka 03.17 · Bima" tetap tampil di shift Bayu | Lolos |

## Screenshot

**Shift Bima, kas tetap terbuka**

![Shift Bima, kas tetap terbuka](screenshot/bima/06-01-ganti-shift-ke-bima-kas-tetap-terbuka.jpg)

**Klik Ganti Shift**

![Klik Ganti Shift](screenshot/bima/06-02-klik-ganti-shift-kembali-ke-pilih-karyawan.jpg)

**Shift Bayu, kas Bima tetap terbuka**

![Shift Bayu, kas Bima tetap terbuka](screenshot/bima/09-05-bayu-tombol-diskon-hilang-di-kasir.jpg)

## Catatan / Bug

- Tidak ada bug.
