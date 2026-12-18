# Pengujian: Pindah Halaman dan Koneksi Terputus

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Klik 11 menu bergantian dengan cepat (Kasir, Transaksi, Produk, Stok, Pelanggan, Laporan, Pengaturan, dst.) | Halaman terakhir tampil normal tanpa error | Halaman Transaksi tampil lengkap, tidak ada error di console browser | Lolos |
| 2 | Matikan Wi-Fi lalu coba simpan data | Muncul label Offline dan pesan koneksi terputus | Tidak diuji (dilewati atas keputusan tim) | Belum diuji |

## Screenshot

**Setelah pindah halaman cepat**

![Setelah pindah halaman cepat](screenshot/bima/12-01-pindah-11-halaman-cepat-tanpa-error.jpg)

## Catatan / Bug

- Tes Wi-Fi mati dilewati. Dari kode: header menampilkan label Offline dan pesan "Koneksi internet terputus. Periksa jaringan lalu coba lagi." — perlu dites manual kalau mau dibuktikan.
