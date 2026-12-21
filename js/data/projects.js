// Data proyek. Edit di sini untuk menambah / mengubah proyek.
// Setiap proyek: id, title, description, highlight (opsional), tags, repo (opsional), images [{src, caption}]
window.PROJECTS = [
  {
    id: "foodorder",
    title: "FoodOrder",
    description:
      "Layanan RESTful API berbasis Spring Boot untuk menangani proses pemesanan makanan secara end-to-end. Mencakup autentikasi JWT, manajemen makanan dan keranjang, proses checkout, serta penyimpanan media menggunakan MinIO.",
    highlight: "",
    tags: ["Spring Boot", "JWT", "MinIO", "PostgreSQL", "REST API"],
    repo: "",
    images: [
      { src: "assets/img/projects/foodorder-01.webp", caption: "Dokumentasi API" },
      { src: "assets/img/projects/foodorder-02.webp", caption: "Struktur dan implementasi kode" }
    ]
  },
  {
    id: "smart-mocaf",
    title: "Smart Mocaf",
    description:
      "Sistem monitoring fermentasi singkong berbasis IoT untuk membantu petani memantau proses fermentasi secara lebih mudah dan efisien. Kondisi fermentasi dipantau secara realtime melalui platform monitoring.",
    highlight:
      "Juara 2 dan mendapat pendanaan Rp15.000.000 dari PT Telkom Indonesia. Diimplementasikan pada 3 kelompok tani (~50 petani).",
    tags: ["Next.js", "React", "TypeScript", "MQTT", "PostgreSQL", "Prisma", "IoT"],
    repo: "https://github.com/AchmadDani/smartmocaf-app",
    images: [
      { src: "assets/img/projects/smart-mocaf-01.webp", caption: "Dashboard admin" },
      { src: "assets/img/projects/smart-mocaf-02.webp", caption: "Monitor perangkat realtime" },
      { src: "assets/img/projects/smart-mocaf-03.webp", caption: "Daftar perangkat" },
      { src: "assets/img/projects/smart-mocaf-04.webp", caption: "Daftar pengguna" },
      { src: "assets/img/projects/smart-mocaf-05.webp", caption: "Dashboard pengguna" },
      { src: "assets/img/projects/smart-mocaf-06.webp", caption: "Detail perangkat" },
      { src: "assets/img/projects/smart-mocaf-07.webp", caption: "Riwayat fermentasi" }
    ]
  },
  {
    id: "detectpolution",
    title: "DetectPolution",
    description:
      "Platform monitoring kualitas udara yang menyediakan informasi kondisi polusi berdasarkan lokasi. Membantu pengguna memantau kualitas udara dan melihat perubahan kondisinya dengan lebih mudah.",
    highlight: "",
    tags: ["Laravel", "PHP", "MySQL", "REST API"],
    repo: "https://github.com/AchmadDani/detectpolution",
    images: [
      { src: "assets/img/projects/detectpolution-01.webp", caption: "Dashboard" },
      { src: "assets/img/projects/detectpolution-02.webp", caption: "Hasil pencarian" }
    ]
  },
  {
    id: "clicksnap",
    title: "ClickSnap",
    description:
      "Aplikasi Point of Sale (POS) berbasis desktop untuk mendukung proses jual-beli dan pengelolaan produk. Menyediakan pengelolaan data produk, stok, transaksi, serta akses terpisah untuk pengguna dan admin.",
    highlight: "",
    tags: ["Java", "Swing", "MySQL", "MVC"],
    repo: "https://github.com/AchmadDani/ClickSnap",
    images: [
      { src: "assets/img/projects/clicksnap-01.webp", caption: "User panel" },
      { src: "assets/img/projects/clicksnap-02.webp", caption: "Purchase user" },
      { src: "assets/img/projects/clicksnap-03.webp", caption: "History transaction user" },
      { src: "assets/img/projects/clicksnap-04.webp", caption: "Manage products admin" },
      { src: "assets/img/projects/clicksnap-05.webp", caption: "History transaction all user (admin)" }
    ]
  },
  {
    id: "sahabat-tani",
    title: "Sahabat Tani",
    description:
      "Aplikasi Android yang membantu petani mengelola tanaman, memperoleh informasi penyakit tanaman, dan memperkirakan waktu panen.",
    highlight: "",
    tags: ["Kotlin", "Jetpack Compose", "Firebase", "SQLite", "MVVM"],
    repo: "https://github.com/AchmadDani/SahabatTani",
    images: [
      { src: "assets/img/projects/sahabat-tani-01.webp", caption: "Register page" },
      { src: "assets/img/projects/sahabat-tani-02.webp", caption: "Login page" },
      { src: "assets/img/projects/sahabat-tani-03.webp", caption: "Dashboard" },
      { src: "assets/img/projects/sahabat-tani-04.webp", caption: "Cek perkiraan panen" },
      { src: "assets/img/projects/sahabat-tani-05.webp", caption: "Daftar penyakit" },
      { src: "assets/img/projects/sahabat-tani-06.webp", caption: "Daftar penyakit tanaman" },
      { src: "assets/img/projects/sahabat-tani-07.webp", caption: "Detail penyakit" },
      { src: "assets/img/projects/sahabat-tani-08.webp", caption: "Riwayat tanam" }
    ]
  },
  {
    id: "moneytracker",
    title: "MoneyTracker",
    description:
      "Aplikasi manajemen keuangan pribadi berbasis web untuk mencatat pemasukan dan pengeluaran harian dengan fitur CRUD.",
    highlight: "",
    tags: ["PHP Native", "JavaScript", "MySQL", "HTML", "CSS"],
    repo: "https://github.com/AchmadDani/MoneyTracker",
    images: [
      { src: "assets/img/projects/moneytracker-01.webp", caption: "Hero page" },
      { src: "assets/img/projects/moneytracker-02.webp", caption: "Dashboard" },
      { src: "assets/img/projects/moneytracker-03.webp", caption: "Catat pengeluaran" },
      { src: "assets/img/projects/moneytracker-04.webp", caption: "Catat pemasukan" },
      { src: "assets/img/projects/moneytracker-05.webp", caption: "Riwayat pencatatan" }
    ]
  }
];
