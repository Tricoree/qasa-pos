# Pengujian: Transaksi Tunai di Kasir

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Klik Ayam Geprek | Masuk keranjang | Ayam Geprek 1 x Rp20.000 | Lolos |
| 2 | Cari "teh" di kolom cari | Hanya menu mengandung "teh" | Tampil Es Teh dan Teh Hangat | Lolos |
| 3 | Tambah Es Teh, klik + dua kali lalu - sekali | Jumlah Es Teh 2 | Es Teh 2 x Rp5.000 = Rp10.000, total Rp30.000 | Lolos |
| 4 | Tekan F12, isi uang Rp20.000 | Uang kurang, tidak bisa selesai | "Kurang Rp10.000", tombol Selesaikan nonaktif | Lolos |
| 5 | Ubah uang jadi Rp35.000, isi catatan pesanan | Kembalian benar | Kembalian Rp5.000 | Lolos |
| 6 | Klik Selesaikan Transaksi | Transaksi tersimpan, struk tampil | Struk #0002: total Rp30.000, tunai Rp35.000, kembali Rp5.000, catatan tercetak, kasir Bima | Lolos |

## Screenshot

**Cari menu**

![Cari menu](screenshot/bima/03-01-cari-menu-teh.jpg)

**Ubah jumlah**

![Ubah jumlah](screenshot/bima/03-02-ubah-jumlah-es-teh-jadi-2.jpg)

**Dialog bayar (F12)**

![Dialog bayar (F12)](screenshot/bima/03-03-dialog-bayar-via-F12.jpg)

**Uang kurang**

![Uang kurang](screenshot/bima/03-04-uang-kurang-tombol-selesai-nonaktif.jpg)

**Kembalian**

![Kembalian](screenshot/bima/03-05-uang-35rb-kembalian-5rb-catatan.jpg)

**Struk**

![Struk](screenshot/bima/03-06-transaksi-berhasil-struk-dengan-catatan.jpg)

## Catatan / Bug

- Tidak ada bug.
- Tombol Cetak Struk tidak diklik karena membuka dialog print browser.
