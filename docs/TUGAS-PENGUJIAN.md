# Tugas Pengujian Bima & Bayu — Qasa POS

Prinsip: **1 bagian diuji = 1 commit.** Bima & Bayu **tidak mengubah kode aplikasi** (folder `src/` dan `supabase/`). Tugasnya menguji aplikasi lalu menulis hasilnya di `docs/pengujian/`. Setiap commit berisi hasil uji yang benar-benar dilakukan. Jangan commit sebelum bagiannya selesai.

Repo resmi: **https://github.com/Tricoree/qasa-pos**

---

## A. Persiapan (sekali saja)

### 1. Pasang 3 aplikasi (kalau belum ada)
- **VS Code** — code.visualstudio.com
- **Git** — git-scm.com/downloads (Windows: klik Next terus sampai selesai)
- **Node.js versi LTS** — nodejs.org (tombol hijau "LTS")

Setelah memasang, tutup lalu buka lagi VS Code.

### 2. Ambil proyek dari GitHub (clone)
1. Buka VS Code → **File → New Window**.
2. Di halaman Welcome klik **Clone Git Repository…** (atau tekan Ctrl+Shift+P / Cmd+Shift+P, ketik `Git: Clone`).
3. Tempel alamat: `https://github.com/Tricoree/qasa-pos.git` → Enter.
4. Pilih folder penyimpanan (mis. Documents) → **Select as Repository Destination**.
5. Kalau diminta login GitHub, login dengan akun GitHub masing-masing.
6. Klik **Open** saat ditanya "Would you like to open the cloned repository?". Kalau muncul "Do you trust the authors?", pilih **Yes, I trust**.

### 3. Buka Terminal di VS Code
Menu **Terminal → New Terminal**. Semua perintah di bawah diketik di sini.

```bash
git config user.name "NAMA_GITHUB_SENDIRI"
git config user.email "EMAIL_GITHUB_SENDIRI"
npm install
```

### 4. Buat file `.env`
1. Di panel kiri VS Code, klik kanan di area kosong (paling luar, sejajar `package.json`) → **New File** → beri nama persis `.env` (diawali titik).
2. Tempel isi yang dikirim Abel lewat chat pribadi (2 baris: `VITE_SUPABASE_URL=...` dan `VITE_SUPABASE_ANON_KEY=...`) → simpan (Ctrl+S / Cmd+S).
3. File ini rahasia: jangan dikirim ke grup, jangan di-commit (sudah otomatis diabaikan git).

### 5. Jalankan aplikasi
```bash
npm run dev
```
Buka **http://localhost:5173** di Chrome. Login akun perangkat dan PIN karyawan diberikan Abel lewat chat pribadi. Biarkan terminal ini tetap terbuka selama menguji (untuk berhenti: Ctrl+C).

### 6. Buat branch sendiri
Buka terminal kedua (tombol **+** di panel terminal), lalu:
- Bima: `git checkout -b bima/pengujian`
- Bayu: `git checkout -b bayu/pengujian`

Buat folder `docs/pengujian/` (klik kanan folder `docs` di panel kiri → New Folder → `pengujian`).

## B. Alur setiap tugas

1. Uji bagiannya sungguhan di http://localhost:5173.
2. Buat file hasil uji sesuai daftar (pakai template di bagian E), simpan screenshot-nya.
3. Commit:
   ```bash
   git add .
   git commit -m "PESAN COMMIT SESUAI DAFTAR"
   ```
4. Push di akhir sesi: `git push -u origin NAMA_BRANCH` (pertama kali); berikutnya cukup `git push`.
5. Buka **Pull Request** ke `main` di GitHub → Abel review & merge.
6. Kalau ketemu bug → buat **Issue** di GitHub (judul + langkah + screenshot). Jangan memperbaiki kodenya sendiri; Abel yang memperbaiki.

---

## C. Tugas Bima (Manajer) — 13 commit

| No | Yang diuji | File | Pesan commit |
|---|---|---|---|
| 1 | Masuk akun perangkat, pilih karyawan, PIN, PIN salah 5x terkunci 5 menit | `docs/pengujian/01-login-dan-pin.md` | `Menambahkan hasil pengujian login dan PIN karyawan` |
| 2 | Buka kas (modal awal), jualan sebelum buka kas ditolak | `docs/pengujian/02-buka-kas.md` | `Menambahkan hasil pengujian buka kas` |
| 3 | Transaksi tunai: pilih menu, cari, ubah jumlah, bayar, kembalian, struk | `docs/pengujian/03-kasir-transaksi-tunai.md` | `Menambahkan hasil pengujian transaksi tunai di kasir` |
| 4 | Diskon, PPN, metode kartu/QRIS, dine in/take away, meja | `docs/pengujian/04-kasir-diskon-pajak-pembayaran.md` | `Menambahkan hasil pengujian diskon, pajak, dan metode pembayaran` |
| 5 | Tahan pesanan (F4/F6), pintasan F2–F12, catatan per item | `docs/pengujian/05-kasir-tahan-pesanan-pintasan.md` | `Menambahkan hasil pengujian tahan pesanan dan pintasan kasir` |
| 6 | Ganti shift (karyawan lain masuk, kas tetap terbuka) | `docs/pengujian/06-ganti-shift.md` | `Menambahkan hasil pengujian ganti shift` |
| 7 | Tutup kas: hitung fisik, selisih, catatan wajib bila selisih | `docs/pengujian/07-tutup-kas.md` | `Menambahkan hasil pengujian tutup kas dan selisih` |
| 8 | Pelanggan: tambah, edit, cari, hapus, pilih pelanggan di kasir | `docs/pengujian/08-pelanggan.md` | `Menambahkan hasil pengujian modul pelanggan` |
| 9 | Hak akses: matikan 1–2 izin karyawan, pastikan menu terkunci | `docs/pengujian/09-hak-akses-karyawan.md` | `Menambahkan hasil pengujian hak akses karyawan` |
| 10 | Log aktivitas di Pengaturan (tercatat setelah ubah data) | `docs/pengujian/10-log-aktivitas.md` | `Menambahkan hasil pengujian log aktivitas` |
| 11 | Export CSV Pelanggan & Stok (bahan + riwayat): buka di Excel/Google Sheets, kolom terpisah rapi, angka bisa dijumlah | `docs/pengujian/21-export-csv-pelanggan-stok.md` | `Menambahkan hasil pengujian export CSV pelanggan dan stok` |
| 12 | Pindah halaman & koneksi: buka semua menu bergantian dengan cepat, matikan Wi-Fi lalu coba simpan data (harus muncul pesan koneksi terputus), nyalakan lagi | `docs/pengujian/22-pindah-halaman-dan-koneksi.md` | `Menambahkan hasil pengujian pindah halaman dan koneksi terputus` |
| 13 | Rangkuman semua hasil uji Bima (tabel lolos/gagal + link Issue) | `docs/pengujian/RINGKASAN-BIMA.md` | `Menambahkan ringkasan hasil pengujian Bima` |

## D. Tugas Bayu — 13 commit

| No | Yang diuji | File | Pesan commit |
|---|---|---|---|
| 1 | Kategori & menu: tambah, edit, nonaktifkan, cari | `docs/pengujian/11-produk-dan-kategori.md` | `Menambahkan hasil pengujian produk dan kategori` |
| 2 | Resep per porsi & perhitungan HPP/margin | `docs/pengujian/12-resep-dan-hpp.md` | `Menambahkan hasil pengujian resep dan HPP` |
| 3 | Stok masuk & bahan terbuang | `docs/pengujian/13-stok-masuk-terbuang.md` | `Menambahkan hasil pengujian stok masuk dan bahan terbuang` |
| 4 | Stok opname (hitung fisik, selisih tercatat) | `docs/pengujian/14-stok-opname.md` | `Menambahkan hasil pengujian stok opname` |
| 5 | Potong bahan otomatis saat menu terjual & porsi tersedia | `docs/pengujian/15-potong-bahan-saat-jual.md` | `Menambahkan hasil pengujian potong bahan saat penjualan` |
| 6 | Batal transaksi: bahan kembali, kas berkurang | `docs/pengujian/16-pembatalan-transaksi.md` | `Menambahkan hasil pengujian pembatalan transaksi` |
| 7 | Riwayat transaksi, filter tanggal, cetak ulang struk | `docs/pengujian/17-riwayat-dan-struk.md` | `Menambahkan hasil pengujian riwayat transaksi dan struk` |
| 8 | Laporan, laporan per karyawan, riwayat kas, export CSV laporan | `docs/pengujian/18-laporan.md` | `Menambahkan hasil pengujian laporan dan export CSV` |
| 9 | Upload foto produk | `docs/pengujian/19-upload-foto-produk.md` | `Menambahkan hasil pengujian upload foto produk` |
| 10 | Mode gelap & tampilan di HP (lebar layar kecil) | `docs/pengujian/20-mode-gelap-dan-tampilan-hp.md` | `Menambahkan hasil pengujian mode gelap dan tampilan HP` |
| 11 | Export CSV Transaksi: rentang tanggal & filter Selesai/Batal, buka di Excel/Google Sheets, jumlah baris sama dengan tabel | `docs/pengujian/23-export-csv-transaksi.md` | `Menambahkan hasil pengujian export CSV transaksi` |
| 12 | Validasi input: nama kosong, harga 0/minus, jumlah terbuang melebihi stok, nomor HP dobel, nama kategori kembar → harus ditolak dengan pesan jelas | `docs/pengujian/24-validasi-input.md` | `Menambahkan hasil pengujian validasi input` |
| 13 | Rangkuman semua hasil uji Bayu (tabel lolos/gagal + link Issue) | `docs/pengujian/RINGKASAN-BAYU.md` | `Menambahkan ringkasan hasil pengujian Bayu` |

---

## E. Template file hasil uji

```markdown
# Pengujian: <Nama Bagian>

- Penguji: <Nama>
- Tanggal: <tanggal>
- Akun / karyawan yang dipakai: <...>

## Skenario

| No | Langkah | Hasil yang diharapkan | Hasil sebenarnya | Status |
|---|---|---|---|---|
| 1 | ... | ... | ... | Lolos / Gagal |
| 2 | ... | ... | ... | Lolos / Gagal |

## Screenshot
(tempel 1–3 screenshot)

## Catatan / Bug
- (kalau ada, tulis link Issue GitHub-nya)
```
