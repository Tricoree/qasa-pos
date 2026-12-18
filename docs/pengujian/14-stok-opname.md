# Pengujian: Stok Opname

- Pelaksanaan: dijalankan di laptop Abel
- Ditinjau oleh: Bayu (isi setelah mengecek ulang hasilnya)
- Tanggal: 19 Desember 2026
- Akun / karyawan yang dipakai: admin@qasa.id (akun perangkat), karyawan Bayu (Kasir)
- Aplikasi: http://localhost:5173 (npm run dev)

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | Klik Opname pada Tepung bumbu | Form opname tampil | Stok sekarang 3.800 gram | Lolos |
| 2 | Isi hasil hitung fisik 3.750 gram + keterangan | Preview stok baru | "Stok setelah disimpan: 3.750 gram" | Lolos |
| 3 | Simpan | Stok jadi 3.750 | Stok 3.750 gram | Lolos |
| 4 | Buka Riwayat Stok | Selisih tercatat | Opname -50 gram, stok akhir 3.750, oleh Bayu | Lolos |

## Screenshot

**Form opname**

![Form opname](screenshot/bayu/04-01-form-stok-opname.jpg)

**Isi hitung fisik**

![Isi hitung fisik](screenshot/bayu/04-02-isi-hitung-fisik.jpg)

**Opname berhasil**

![Opname berhasil](screenshot/bayu/04-03-stok-opname-berhasil.jpg)

**Selisih tercatat**

![Selisih tercatat](screenshot/bayu/04-04-riwayat-selisih-opname-tercatat.jpg)

## Catatan / Bug

- Tidak ada bug.
