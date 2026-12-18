# Pengujian: Pembatalan Transaksi

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Transaksi, klik #0001, Batalkan | Alasan wajib diisi | Tombol "Ya, batalkan" baru aktif setelah alasan diisi | Lolos |
| 2 | Isi alasan, konfirmasi | Transaksi jadi Batal | "#0001 dibatalkan, bahan baku dikembalikan", status Batal | Lolos |
| 3 | Buka Riwayat Stok | Bahan kembali | Batal trx: Tepung bumbu +100 gram, Minyak goreng +40 ml | Lolos |
| 4 | Buka dialog Tutup kas (tanpa menutup) | Uang seharusnya berkurang | Baris "Pengembalian (transaksi batal)" ikut menghitung Rp24.000 | Lolos |

## Screenshot

**Isi alasan**

![Isi alasan](screenshot/bayu/06-01-isi-alasan-pembatalan.jpg)

**Dibatalkan**

![Dibatalkan](screenshot/bayu/06-02-transaksi-dibatalkan-bahan-dikembalikan.jpg)

**Bahan kembali**

![Bahan kembali](screenshot/bayu/06-03-riwayat-stok-bahan-kembali-batal-trx.jpg)

**Kas berkurang**

![Kas berkurang](screenshot/bayu/06-04-kas-berkurang-pengembalian-transaksi-batal.jpg)

## Catatan / Bug

- Tidak ada bug.
