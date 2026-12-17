# Aplikasi Admin Minar Jaya Logam

Aplikasi desktop Windows berbasis Electron untuk mengelola etalase, menghitung kebutuhan material, menyusun estimasi harga jual, membuat penawaran, dan menyiapkan konten marketplace Minar Jaya Logam.

Repositori: https://github.com/anggasastra/Aplikasi-Admin-Minar-Jaya-Logam

## Download EXE

Halaman rilis terbaru: https://github.com/anggasastra/Aplikasi-Admin-Minar-Jaya-Logam/releases/latest

| File | Keterangan |
| --- | --- |
| `MinarJayaLogam-Admin-Setup-1.0.0.exe` | Installer. Pilih ini untuk pemasangan normal (bisa pilih folder instalasi). |
| `MinarJayaLogam-Admin-Portable-1.0.0.exe` | Portable. Langsung dijalankan, tidak perlu instal. |
| `SHA256SUMS.txt` | Hash SHA-256 untuk verifikasi file download. |

Link langsung versi 1.0.0:

- Installer: https://github.com/anggasastra/Aplikasi-Admin-Minar-Jaya-Logam/releases/latest/download/MinarJayaLogam-Admin-Setup-1.0.0.exe
- Portable: https://github.com/anggasastra/Aplikasi-Admin-Minar-Jaya-Logam/releases/latest/download/MinarJayaLogam-Admin-Portable-1.0.0.exe

Persyaratan: Windows 10/11 64-bit. Jika link download mengembalikan 404, buka halaman rilis terbaru — nama file berubah mengikuti versi di `package.json`.

## Fitur

### Etalase
- CRUD produk: nama, kategori, tipe, ukuran, deskripsi, gambar, dan video YouTube.
- Harga jual per m² dua mode: otomatis dari resep material + margin, atau manual.
- Filter kategori, pencarian, dan mode presentasi klien.
- Paket listing marketplace: judul SEO, deskripsi, harga, hashtag, ekspor CSV, serta shortcut ke Facebook Marketplace, Shopee, dan Tokopedia.

### Kalkulator
- Input panjang, lebar, tinggi, dan nama pelanggan.
- Penambahan material manual atau dari resep produk.
- Perhitungan otomatis luas, kebutuhan material, biaya, margin, dan harga jual.
- Dataset penyesuaian hasil proyek nyata (`AI logs`) untuk kalibrasi estimasi.

### Database
- CRUD material: nama, kategori, satuan, dan harga.
- CRUD produk beserta resep material.
- Perubahan harga material otomatis menyegarkan kalkulator dan harga etalase mode otomatis.
- Ekspor/impor database JSON dan reset ke data standar.

### Penawaran
- Cetak atau simpan sebagai PDF lewat dialog print Windows.
- Ekspor penawaran ke Excel (XLSX).
- Salin format penawaran siap kirim ke WhatsApp.
- Riwayat proyek tersimpan.

### Pengaturan & sinkronisasi
- Identitas toko, logo, nomor WhatsApp, dan sertifikat.
- Sinkronisasi data ke Supabase (tabel `etalase_sync`, baris `ADMIN_FULL_DB` dan `PUBLIC_ETALASE`).
- Cache lokal di `localStorage` sebagai cadangan saat internet putus.

## Menjalankan dari sumber

Butuh Node.js 20 atau lebih baru.

```bash
npm ci
npm start
```

Membuat EXE lokal:

```bash
npm run dist
```

Hasil build ada di folder `dist/`:

- `MinarJayaLogam-Admin-Setup-<versi>.exe`
- `MinarJayaLogam-Admin-Portable-<versi>.exe`

Build juga bisa dipicu dari GitHub Actions lewat tab **Actions > Build & Release Windows EXE > Run workflow**.

## Struktur proyek

| Path | Fungsi |
| --- | --- |
| `index.html` | Seluruh antarmuka dan logika aplikasi (single-file app). |
| `main.js` | Proses utama Electron: jendela, keamanan navigasi, dan link eksternal. |
| `package.json` | Metadata aplikasi, script, dan konfigurasi electron-builder. |
| `package-lock.json` | Lockfile dependency untuk build yang reproducible. |
| `.github/workflows/build-exe.yml` | Otomatisasi build EXE dan publish ke GitHub Releases. |
| `RELEASE_NOTES.md` | Catatan yang dipakai sebagai body release GitHub. |

## Data, keamanan, dan privasi

- Aplikasi memakai **publishable key** Supabase. Kunci ini memang dirancang untuk dipakai di sisi klien dan tidak bisa dipakai untuk melewati Row Level Security. Jangan pernah menaruh `service_role key` di repositori ini.
- Pastikan RLS dan kebijaksanaan akses pada tabel `etalase_sync` sudah dikonfigurasi di Supabase sebelum aplikasi dipakai bersama.
- Perubahan disimpan ke cache lokal terlebih dahulu, lalu disinkronkan ke cloud. Jika cloud tidak terjangkau, status berubah menjadi **Mode Lokal** dan tombol sinkron bisa dipakai untuk mencoba lagi setelah koneksi kembali.
- File database hasil ekspor berisi data bisnis. Simpan di lokasi yang aman.

## Troubleshooting

| Gejala | Penanganan |
| --- | --- |
| Windows SmartScreen memperingatkan aplikasi tidak dikenal | Aplikasi belum ditandatangani secara digital. Klik **More info > Run anyway** hanya jika file berasal dari repositori ini. Cocokkan hash dengan `SHA256SUMS.txt`. |
| Tampilan polos / ikon hilang | Aplikasi memuat Tailwind, Font Awesome, SheetJS, dan Supabase dari CDN. Pastikan komputer terhubung internet saat pertama kali membuka aplikasi. |
| Ekspor Excel tidak bekerja | SheetJS dimuat dari CDN. Periksa koneksi internet atau blokir browser/proxy perusahaan. |
| Status sinkronisasi error | Periksa koneksi internet, URL Supabase, dan aturan RLS pada tabel `etalase_sync`. |
| Download EXE 404 | workflow GitHub Actions belum selesai atau versi sudah berubah. Buka halaman rilis terbaru. |

## Catatan rilis

Versi aplikasi dikontrol dari field `version` di `package.json`. Setiap push ke `main` membuat atau memperbarui release `v<versi>` dan mengunggah kedua file EXE beserta checksum-nya.
