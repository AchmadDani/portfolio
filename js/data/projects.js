// Data proyek (mendukung bahasa EN & ID). Edit di sini untuk menambah / mengubah proyek.
window.PROJECTS = [
  {
    id: "foodorder",
    title: "FoodOrder",
    description: {
      en: "A Spring Boot RESTful API service handling end-to-end food ordering flows, including JWT authentication, menu and cart management, checkout, and MinIO object storage for media assets.",
      id: "Layanan RESTful API berbasis Spring Boot untuk menangani proses pemesanan makanan secara end-to-end. Mencakup autentikasi JWT, manajemen makanan dan keranjang, proses checkout, serta penyimpanan media menggunakan MinIO."
    },
    highlight: "",
    tags: ["Spring Boot", "JWT", "MinIO", "PostgreSQL", "REST API"],
    repo: "",
    images: [
      {
        src: "assets/img/projects/foodorder-01.webp",
        caption: { en: "API documentation", id: "Dokumentasi API" }
      },
      {
        src: "assets/img/projects/foodorder-02.webp",
        caption: { en: "Code structure and implementation", id: "Struktur dan implementasi kode" }
      }
    ]
  },
  {
    id: "smart-mocaf",
    title: "Smart Mocaf",
    description: {
      en: "An IoT-based cassava fermentation monitoring system that helps farmers track fermentation conditions in real time more easily and efficiently through a web platform.",
      id: "Sistem monitoring fermentasi singkong berbasis IoT untuk membantu petani memantau proses fermentasi secara lebih mudah dan efisien. Kondisi fermentasi dipantau secara realtime melalui platform monitoring."
    },
    highlight: {
      en: "2nd Place winner with IDR 15,000,000 funding from PT Telkom Indonesia. Deployed across 3 farming groups (~50 farmers).",
      id: "Juara 2 dan mendapat pendanaan Rp15.000.000 dari PT Telkom Indonesia. Diimplementasikan pada 3 kelompok tani (~50 petani)."
    },
    tags: ["Next.js", "React", "TypeScript", "MQTT", "PostgreSQL", "Prisma", "IoT"],
    repo: "https://github.com/AchmadDani/smartmocaf-app",
    links: [
      {
        label: { en: "Instagram (@telkomuniversity)", id: "Instagram (@telkomuniversity)" },
        url: "https://www.instagram.com/p/Daw4DK8oM0c/?img_index=1"
      }
    ],
    images: [
      {
        src: "assets/img/projects/smart-mocaf-01.webp",
        caption: { en: "Admin dashboard", id: "Dashboard admin" }
      },
      {
        src: "assets/img/projects/smart-mocaf-02.webp",
        caption: { en: "Real-time device monitor", id: "Monitor perangkat realtime" }
      },
      {
        src: "assets/img/projects/smart-mocaf-03.webp",
        caption: { en: "Device list", id: "Daftar perangkat" }
      },
      {
        src: "assets/img/projects/smart-mocaf-04.webp",
        caption: { en: "User list", id: "Daftar pengguna" }
      },
      {
        src: "assets/img/projects/smart-mocaf-05.webp",
        caption: { en: "User dashboard", id: "Dashboard pengguna" }
      },
      {
        src: "assets/img/projects/smart-mocaf-06.webp",
        caption: { en: "Device details", id: "Detail perangkat" }
      },
      {
        src: "assets/img/projects/smart-mocaf-07.webp",
        caption: { en: "Fermentation history", id: "Riwayat fermentasi" }
      }
    ]
  },
  {
    id: "detectpolution",
    title: "DetectPolution",
    description: {
      en: "An air quality monitoring platform providing location-based pollution insights, helping users track air quality levels and observe changes easily.",
      id: "Platform monitoring kualitas udara yang menyediakan informasi kondisi polusi berdasarkan lokasi. Membantu pengguna memantau kualitas udara dan melihat perubahan kondisinya dengan lebih mudah."
    },
    highlight: "",
    tags: ["Laravel", "PHP", "MySQL", "REST API"],
    repo: "https://github.com/AchmadDani/detectpolution",
    images: [
      {
        src: "assets/img/projects/detectpolution-01.webp",
        caption: { en: "Dashboard", id: "Dashboard" }
      },
      {
        src: "assets/img/projects/detectpolution-02.webp",
        caption: { en: "Search results", id: "Hasil pencarian" }
      }
    ]
  },
  {
    id: "moneytracker",
    title: "MoneyTracker",
    badge: {
      img: "assets/img/sinta-s5.png",
      alt: "SINTA 5",
      url: "https://doi.org/10.22441/fifo.2023.v15i2.010",
      title: { en: "Published in SINTA 5 Journal", id: "Terbit di Jurnal SINTA 5" }
    },
    description: {
      en: "A web-based personal finance tracker for recording daily income and expenses with full CRUD functionality.",
      id: "Aplikasi manajemen keuangan pribadi berbasis web untuk mencatat pemasukan dan pengeluaran harian dengan fitur CRUD."
    },
    highlight: {
      en: "Published in a SINTA 5 accredited journal (FIFO, Vol. 15 No. 2, 2023).",
      id: "Dipublikasikan pada jurnal terakreditasi SINTA 5 (FIFO, Vol. 15 No. 2, 2023)."
    },
    tags: ["PHP Native", "JavaScript", "MySQL", "HTML", "CSS"],
    repo: "https://github.com/AchmadDani/MoneyTracker",
    links: [
      {
        label: { en: "Read Journal (SINTA 5)", id: "Baca Jurnal (SINTA 5)" },
        url: "https://doi.org/10.22441/fifo.2023.v15i2.010"
      }
    ],
    images: [
      {
        src: "assets/img/projects/moneytracker-01.webp",
        caption: { en: "Hero page", id: "Halaman utama" }
      },
      {
        src: "assets/img/projects/moneytracker-02.webp",
        caption: { en: "Dashboard", id: "Dashboard" }
      },
      {
        src: "assets/img/projects/moneytracker-03.webp",
        caption: { en: "Record expense", id: "Catat pengeluaran" }
      },
      {
        src: "assets/img/projects/moneytracker-04.webp",
        caption: { en: "Record income", id: "Catat pemasukan" }
      },
      {
        src: "assets/img/projects/moneytracker-05.webp",
        caption: { en: "Transaction history", id: "Riwayat pencatatan" }
      }
    ]
  },
  {
    id: "clicksnap",
    title: "ClickSnap",
    description: {
      en: "A desktop Point of Sale (POS) application supporting retail sales and product management, featuring inventory tracking, transactions, and role-based access for users and admins.",
      id: "Aplikasi Point of Sale (POS) berbasis desktop untuk mendukung proses jual-beli dan pengelolaan produk. Menyediakan pengelolaan data produk, stok, transaksi, serta akses terpisah untuk pengguna dan admin."
    },
    highlight: "",
    tags: ["Java", "Swing", "MySQL", "MVC"],
    repo: "https://github.com/AchmadDani/ClickSnap",
    images: [
      {
        src: "assets/img/projects/clicksnap-01.webp",
        caption: { en: "User panel", id: "Panel pengguna" }
      },
      {
        src: "assets/img/projects/clicksnap-02.webp",
        caption: { en: "User purchase flow", id: "Transaksi pembelian pengguna" }
      },
      {
        src: "assets/img/projects/clicksnap-03.webp",
        caption: { en: "User transaction history", id: "Riwayat transaksi pengguna" }
      },
      {
        src: "assets/img/projects/clicksnap-04.webp",
        caption: { en: "Admin product management", id: "Manajemen produk (admin)" }
      },
      {
        src: "assets/img/projects/clicksnap-05.webp",
        caption: { en: "All-user transaction history (admin)", id: "Riwayat transaksi semua pengguna (admin)" }
      }
    ]
  },
  {
    id: "sahabat-tani",
    title: "Sahabat Tani",
    description: {
      en: "An Android application that helps farmers manage crops, access plant disease information, and estimate harvest schedules.",
      id: "Aplikasi Android yang membantu petani mengelola tanaman, memperoleh informasi penyakit tanaman, dan memperkirakan waktu panen."
    },
    highlight: "",
    tags: ["Kotlin", "Jetpack Compose", "Firebase", "SQLite", "MVVM"],
    repo: "https://github.com/AchmadDani/SahabatTani",
    images: [
      {
        src: "assets/img/projects/sahabat-tani-01.webp",
        caption: { en: "Register page", id: "Halaman daftar" }
      },
      {
        src: "assets/img/projects/sahabat-tani-02.webp",
        caption: { en: "Login page", id: "Halaman masuk" }
      },
      {
        src: "assets/img/projects/sahabat-tani-03.webp",
        caption: { en: "Dashboard", id: "Dashboard" }
      },
      {
        src: "assets/img/projects/sahabat-tani-04.webp",
        caption: { en: "Harvest time estimator", id: "Cek perkiraan panen" }
      },
      {
        src: "assets/img/projects/sahabat-tani-05.webp",
        caption: { en: "Disease directory", id: "Daftar penyakit" }
      },
      {
        src: "assets/img/projects/sahabat-tani-06.webp",
        caption: { en: "Crop disease list", id: "Daftar penyakit tanaman" }
      },
      {
        src: "assets/img/projects/sahabat-tani-07.webp",
        caption: { en: "Disease details", id: "Detail penyakit" }
      },
      {
        src: "assets/img/projects/sahabat-tani-08.webp",
        caption: { en: "Planting history", id: "Riwayat tanam" }
      }
    ]
  }
];
