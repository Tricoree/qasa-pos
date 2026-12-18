# Ringkasan Hasil Pengujian Bima

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima
- Tanggal: 19 Desember 2026

| No | Bagian | File | Hasil | Catatan |
|---|---|---|---|---|
| 1 | Login & PIN | [01-login-dan-pin.md](01-login-dan-pin.md) | Lolos | - |
| 2 | Buka kas | [02-buka-kas.md](02-buka-kas.md) | Lolos | - |
| 3 | Transaksi tunai | [03-kasir-transaksi-tunai.md](03-kasir-transaksi-tunai.md) | Lolos | Cetak struk tidak diklik |
| 4 | Diskon, pajak, pembayaran | [04-kasir-diskon-pajak-pembayaran.md](04-kasir-diskon-pajak-pembayaran.md) | Lolos | - |
| 5 | Tahan pesanan & pintasan | [05-kasir-tahan-pesanan-pintasan.md](05-kasir-tahan-pesanan-pintasan.md) | Lolos | F9 hanya fokus ke dropdown |
| 6 | Ganti shift | [06-ganti-shift.md](06-ganti-shift.md) | Lolos | - |
| 7 | Tutup kas | [07-tutup-kas.md](07-tutup-kas.md) | Lolos | - |
| 8 | Pelanggan | [08-pelanggan.md](08-pelanggan.md) | Lolos setelah perbaikan | Nomor +62/08 dobel lolos, diperbaiki |
| 9 | Hak akses | [09-hak-akses-karyawan.md](09-hak-akses-karyawan.md) | Lolos | - |
| 10 | Log aktivitas | [10-log-aktivitas.md](10-log-aktivitas.md) | Lolos | Perlu klik Muat ulang |
| 11 | Export CSV pelanggan & stok | [21-export-csv-pelanggan-stok.md](21-export-csv-pelanggan-stok.md) | Sebagian | Belum dibuka di Excel |
| 12 | Pindah halaman & koneksi | [22-pindah-halaman-dan-koneksi.md](22-pindah-halaman-dan-koneksi.md) | Sebagian | Tes Wi-Fi dilewati |

Keterangan: "Lolos" = semua skenario sesuai harapan. "Lolos setelah perbaikan" = bug ditemukan lalu diperbaiki dan dites ulang. "Sebagian" = ada langkah yang belum diuji.

Belum ada Issue GitHub yang dibuat untuk temuan di atas; bug yang ditemukan langsung diperbaiki oleh developer (Abel) di commit 1e22de2 dan e0c5553.
