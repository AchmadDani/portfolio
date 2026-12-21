# Portofolio Achmad Dani Saputra

Website portofolio statis (HTML, CSS, JavaScript tanpa build tools).

## Cara menjalankan

Cara paling mudah: buka `index.html` langsung di browser (double-click).

Jika ingin lewat server lokal:

```bash
cd portfolio
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Mengubah konten

- **Nama, bio, dan kontak**: edit bagian `<section class="intro">` dan `<footer>` di `index.html`.
- **Proyek**: edit array `window.PROJECTS` di `js/projects.js`. Tambahkan proyek baru dengan menyalin satu blok objek.
- **Gambar proyek**: letakkan file di `assets/img/` lalu sesuaikan `src` dan `caption` pada setiap proyek.
- **Warna**: variabel warna ada di bagian atas `css/style.css` (`:root` untuk dark, `[data-theme="light"]` untuk light).
- **Avatar**: saat ini berupa inisial "AD". Untuk memakai foto, ganti isi `<a class="avatar">` dengan `<img>` berbentuk lingkaran.

Tema dark/light bisa diganti dari tombol di pojok kanan atas, pilihannya tersimpan di browser.
