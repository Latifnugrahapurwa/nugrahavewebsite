# Nugrahave Website (Multi-Page)

Struktur website **Nugrahave** yang sudah dipecah agar mudah diedit, dirawat, dan dikembangkan saat installer `.exe` sudah siap dirilis.

## Struktur Folder
- `index.html` — Beranda utama (Hero, Panel Interaktif, Preset Showcase, Before/After Slider, FAQ)
- `download.html` — Halaman khusus unduh installer `.exe`, perintah clone GitHub, dan Changelog
- `about.html` — Halaman Tentang Nugrahave, visi, dan roadmap
- `css/styles.css` — Seluruh tema *modern frosted glassmorphism* & animasi
- `js/main.js` — Logika interaktif (sliding tab pill, kontrol MOGRT, slider Before/After, modal, FAQ)

## Cara Edit Cepat
1. **Mengganti tautan download `.exe`:** Buka `download.html`, cari bagian `Windows Installer (.exe)`, lalu ganti `href="#"` pada tombol **Download Setup.exe** dengan URL installer kamu (misalnya GitHub Releases).
2. **Menambah catatan update:** Tambahkan blok `.changelog-item` baru di bagian `#changelog` pada `download.html`.
3. **Menyesuaikan warna / tema:** Edit variabel CSS di bagian paling atas file `css/styles.css` (`:root`).
