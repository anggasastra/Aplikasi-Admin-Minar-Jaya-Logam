# Minar Jaya Logam Admin — Build Windows

Build otomatis dari branch `main` melalui GitHub Actions.

## File yang bisa diunduh

- `MinarJayaLogam-Admin-Setup-<versi>.exe` — installer Windows x64. Direkomendasikan untuk pemakaian sehari-hari.
- `MinarJayaLogam-Admin-Portable-<versi>.exe` — versi portable, langsung dijalankan tanpa instalasi.
- `SHA256SUMS.txt` — hash SHA-256 untuk memastikan file unduhan tidak rusak atau berubah.

## Sebelum menjalankan

- Sistem operasi: Windows 10/11 64-bit.
- Aplikasi belum ditandatangani secara digital. Jika muncul peringatan SmartScreen, verifikasi hash file terlebih dahulu, lalu pilih **More info > Run anyway**.
- Koneksi internet diperlukan untuk memuat pustaka tampilan (Tailwind, Font Awesome), SheetJS untuk ekspor Excel, dan sinkronisasi data Supabase.
- Saat internet tidak tersedia, aplikasi memakai data lokal yang tersimpan di komputer. Perubahan tetap tersimpan lokal dan bisa disinkronkan kembali lewat tombol status sinkronisasi.

## Verifikasi unduhan

Di PowerShell:

```powershell
Get-FileHash .\MinarJayaLogam-Admin-Setup-<versi>.exe -Algorithm SHA256
```

Bandingkan hasilnya dengan baris yang sesuai di `SHA256SUMS.txt`.

Dokumentasi lengkap ada di README repositori: https://github.com/anggasastra/Aplikasi-Admin-Minar-Jaya-Logam#readme
