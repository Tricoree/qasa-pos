# Pengujian: Diskon, Pajak, dan Metode Pembayaran

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bima (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bima (Manajer)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Pilih Take Away | Kolom meja tidak dipakai | Kolom Meja hilang | Lolos |
| 2 | Pilih pelanggan UJI-Pelanggan Satu, Kentang Goreng 2x, diskon Rp4.000 | Subtotal Rp24.000, diskon -Rp4.000 | Subtotal Rp24.000, diskon -Rp4.000, total Rp20.000 | Lolos |
| 3 | Nyalakan PPN 11% | Pajak 11% dari Rp20.000 = Rp2.200 | Pajak Rp2.200, total Rp22.200 | Lolos |
| 4 | Pilih QRIS lalu bayar | Dicatat sebesar total | Info "Pembayaran QRIS dicatat sebesar total"; struk #0003: Take Away, pelanggan, diskon, pajak, QRIS Rp22.200 | Lolos |
| 5 | Dine In, meja 7, Es Jeruk, metode Kartu | Struk mencatat meja dan kartu | Struk #0004: "Dine In · Meja 7", Kartu Rp7.000 | Lolos |

## Screenshot

**Take Away**

![Take Away](screenshot/bima/04-01-take-away-kolom-meja-hilang.jpg)

**Diskon dan pelanggan**

![Diskon dan pelanggan](screenshot/bima/04-02-diskon-4000-pelanggan-dipilih.jpg)

**PPN 11% dan QRIS**

![PPN 11% dan QRIS](screenshot/bima/04-03-ppn-11persen-qris-total-22200.jpg)

**Dialog QRIS**

![Dialog QRIS](screenshot/bima/04-04-dialog-bayar-qris.jpg)

**Struk diskon, pajak, QRIS**

![Struk diskon, pajak, QRIS](screenshot/bima/04-05-struk-diskon-pajak-qris-take-away-pelanggan.jpg)

**Dine In meja 7, kartu**

![Dine In meja 7, kartu](screenshot/bima/04-06-dine-in-meja-7-metode-kartu.jpg)

**Struk kartu**

![Struk kartu](screenshot/bima/04-07-struk-dine-in-meja-7-kartu.jpg)

## Catatan / Bug

- Tidak ada bug. Perhitungan diskon dan PPN sesuai.
