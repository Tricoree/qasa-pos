# Pengujian: Tahan Pesanan dan Pintasan Kasir

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Tekan F2 | Kursor pindah ke kolom cari | Kolom cari aktif, bisa langsung mengetik | Lolos |
| 2 | Tambah Ayam Geprek, isi catatan item "UJI tanpa sambal" | Catatan tampil di bawah item | Catatan merah tampil di item | Lolos |
| 3 | Tekan F4 | Pesanan ditahan, keranjang kosong | "Pesanan 03.16 ditahan", badge Tertahan 1 | Lolos |
| 4 | Tekan F6 | Daftar pesanan tertahan muncul | Muncul "Pesanan 03.16 - 1 item - Rp20.000" | Lolos |
| 5 | Klik Lanjutkan | Pesanan kembali ke keranjang beserta catatan | Ayam Geprek + catatan kembali | Lolos |
| 6 | Tekan F8 | Kolom diskon terbuka | Kolom diskon aktif | Lolos |
| 7 | Tekan F9 | Pilihan pelanggan aktif | Dropdown pelanggan mendapat fokus | Lolos |
| 8 | Tekan tombol + lalu - di keyboard | Jumlah item naik lalu turun | Jumlah 2 lalu kembali 1 | Lolos |
| 9 | Tekan F12, Uang pas, selesai | Struk mencetak catatan per item | Struk #0005 menampilkan "* UJI tanpa sambal" | Lolos |

## Screenshot

**F2 fokus cari**

![F2 fokus cari](screenshot/bima/05-01-F2-fokus-ke-kolom-cari.jpg)

**Catatan per item**

![Catatan per item](screenshot/bima/05-02-catatan-per-item-tanpa-sambal.jpg)

**F4 tahan**

![F4 tahan](screenshot/bima/05-03-F4-pesanan-ditahan.jpg)

**F6 daftar tertahan**

![F6 daftar tertahan](screenshot/bima/05-04-F6-daftar-pesanan-tertahan.jpg)

**Lanjutkan dan F8**

![Lanjutkan dan F8](screenshot/bima/05-05-lanjutkan-pesanan-tertahan-dan-F8-diskon.jpg)

**F9 pelanggan**

![F9 pelanggan](screenshot/bima/05-06-F9-fokus-ke-pilihan-pelanggan.jpg)

**Tombol + keyboard**

![Tombol + keyboard](screenshot/bima/05-07-tombol-plus-keyboard-jumlah-jadi-2.jpg)

**F12 uang pas**

![F12 uang pas](screenshot/bima/05-08-minus-keyboard-lalu-F12-uang-pas.jpg)

**Struk dengan catatan item**

![Struk dengan catatan item](screenshot/bima/05-09-struk-tercetak-catatan-per-item.jpg)

## Catatan / Bug

- Tidak ada bug.
- F9 hanya memberi fokus ke dropdown pelanggan (daftarnya tidak langsung terbuka). Pilihan bisa diganti dengan panah atas/bawah.
