# Pengujian: Log Aktivitas

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Buka Pengaturan, Log aktivitas, filter Semua | Perubahan data terbaru tercatat | Tambah/ubah/hapus pelanggan oleh Bima tercatat lengkap dengan detail | Lolos |
| 2 | Filter Karyawan & akun | Masuk shift dan PIN terkunci tercatat | "Mulai bertugas (masuk PIN)" dan "PIN dikunci, salah 5 kali Bima" | Lolos |
| 3 | Ubah hak akses Bayu lalu lihat log | Perubahan hak akses tercatat | Baru muncul setelah klik Muat ulang; detail izin sebelum dan sesudah tercatat | Lolos |
| 4 | Filter Menu & stok | Perubahan menu tercatat | Ubah harga Rp10.000 jadi Rp12.000 dan status menu oleh Bayu tercatat | Lolos |
| 5 | Filter Kas & transaksi | Buka/tutup kas dan pembatalan tercatat | Buka kas #2, tutup kas #1 (selisih -Rp5.000), batal transaksi #0001 tercatat | Lolos |

## Screenshot

**Log semua**

![Log semua](screenshot/bima/10-01-log-aktivitas-semua.jpg)

**Log karyawan**

![Log karyawan](screenshot/bima/10-02-log-karyawan-pin-dikunci-dan-masuk-shift.jpg)

**Log hak akses**

![Log hak akses](screenshot/bima/10-03-log-perubahan-hak-akses-bayu.jpg)

**Log menu & stok**

![Log menu & stok](screenshot/bima/10-04-log-menu-dan-stok.jpg)

**Log kas & transaksi**

![Log kas & transaksi](screenshot/bima/10-05-log-kas-dan-transaksi.jpg)

## Catatan / Bug

- Catatan kecil: log tidak memperbarui diri sendiri. Perubahan baru baru tampil setelah klik tombol Muat ulang.
