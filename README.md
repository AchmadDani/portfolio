# Portofolio Achmad Dani Saputra

Website portofolio statis (HTML, CSS, JavaScript tanpa build tools) yang siap dijalankan langsung atau di-deploy ke GitHub Pages.

## Struktur Direktori

```text
portfolio/
├── index.html                  # Halaman utama (intro, proyek, achievement)
├── detail.html                 # Halaman detail per slug + slider galeri
├── slk/
│   └── index.html              # Generator Surat Lamaran Kerja & Cover Letter (PDF / DOC / Copy)
├── assets/
│   ├── docs/
│   │   └── Achmad Dani Saputra_CV.pdf
│   └── img/
│       ├── profile.jpg
│       ├── projects/           # Screenshot proyek
│       └── achievements/       # Foto & sertifikat pencapaian
├── css/
│   ├── style.css               # Entrypoint CSS (@import) + aturan responsif
│   ├── base.css                # Tema (dark/light), reset, layout dasar, header, footer
│   ├── components.css          # Banner interaktif, intro, kontak, card, tech tags
│   └── detail.css              # Halaman detail & slider galeri
└── js/
    ├── data/
    │   ├── projects.js         # Data proyek (window.PROJECTS)
    │   └── achievements.js     # Data pencapaian (window.ACHIEVEMENTS)
    ├── components/
    │   ├── i18n.js             # Switch bahasa ganda (EN / ID)
    │   ├── theme.js            # Toggle tema dark/light bersama
    │   ├── tech-icons.js       # Mapping logo tech stack (fallback ke teks)
    │   ├── ambient.js          # Partikel butiran putih halus di latar belakang
    │   ├── cover.js            # Sampul animasi pixel-art snowboarder di atas profil
    │   ├── effects.js          # Spotlight card, scroll-reveal, scroll-spy navbar
    │   └── command-palette.js  # Command palette cepat (Ctrl+K / Cmd+K)
    └── pages/
        ├── home.js             # Renderer card beranda
        └── detail.js           # Controller halaman detail & slider
```

## Cara Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
cd portfolio
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Cara Update Konten

- **Profil, bio, dan sosial media**: edit bagian `<section class="intro">` di `index.html`.
- **File CV**: ganti file PDF di `assets/docs/Achmad Dani Saputra_CV.pdf`.
- **Proyek baru**: tambah objek baru di `js/data/projects.js` dan simpan fotonya di `assets/img/projects/`.
- **Achievement baru**: tambah objek baru di `js/data/achievements.js` dan simpan fotonya di `assets/img/achievements/`.
- **Logo tech stack baru**: tambahkan mapping ikonnya di `js/components/tech-icons.js`.
