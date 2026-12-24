// Pengelola bahasa ganda (EN / ID) untuk seluruh halaman.
(function () {
  "use strict";

  var DICT = {
    en: {
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.achievements": "Achievements",
      "nav.back": "\u2190 Back",
      "intro.role": "Software Developer",
      "intro.status": "Available for opportunities \u00b7 Bandung",
      "hl.intern": "11-Month Full Stack Intern",
      "hl.paper": "Best Paper Award (ICDSG)",
      "hl.award": "Competition Winner",
      "hl.journal": "SINTA 5 Publication",
      "intro.bio":
        "Final-year Informatics student passionate about software engineering, particularly backend and full-stack web development. Experienced with Java Spring Boot, React, and REST APIs through projects and internships, covering system design, implementation, and integration. Committed to continuous learning and building practical software solutions.",
      "contact.email": "Get in touch",
      "contact.resume": "Resume",
      "contact.socials": "Socials",
      "sections.projects": "Projects",
      "sections.achievements": "Achievements",
      "card.viewDetails": "View details \u2192",
      "detail.badgeProject": "Project",
      "detail.badgeAchievement": "Achievement",
      "detail.description": "Description",
      "detail.techStack": "Tech Stack",
      "detail.repo": "View GitHub Repository \u2197",
      "detail.websiteFallback": "Visit Website",
      "detail.notFoundTitle": "Content not found",
      "detail.notFoundDesc": "The requested item does not exist in this portfolio.",
      "detail.backHome": "\u2190 Back to home",
      "footer.location": "Bandung, West Java, Indonesia",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "lang.switchTitle": "Switch language to Bahasa Indonesia",
      "cmd.navGroup": "Navigation",
      "cmd.actionsGroup": "Quick Actions",
      "cmd.socialsGroup": "Socials",
      "cmd.homeHint": "Top of page",
      "cmd.projectsHint": "Featured work",
      "cmd.achievementsHint": "Awards & honors",
      "cmd.downloadResume": "Download Resume",
      "cmd.copyEmail": "Copy Email",
      "cmd.toggleTheme": "Toggle Theme (Dark / Light)",
      "cmd.toggleLang": "Switch Language (EN / ID)",
      "cmd.themeHint": "Theme",
      "cmd.langHint": "Language",
      "cmd.placeholder": "Search projects, achievements, or actions...",
      "cmd.empty": "No matching results.",
      "toast.resume": "Downloading resume...",
      "toast.emailCopied": "Email copied: ",
      "cover.hint": "Click to jump!"
    },
    id: {
      "nav.home": "Beranda",
      "nav.projects": "Proyek",
      "nav.achievements": "Pencapaian",
      "nav.back": "\u2190 Kembali",
      "intro.role": "Software Developer",
      "intro.status": "Terbuka untuk peluang baru \u00b7 Bandung",
      "hl.intern": "Magang Full Stack 11 Bulan",
      "hl.paper": "Best Paper Award (ICDSG)",
      "hl.award": "Juara Kompetisi",
      "hl.journal": "Publikasi Jurnal SINTA 5",
      "intro.bio":
        "Mahasiswa tingkat akhir Teknik Informatika yang memiliki ketertarikan pada pengembangan perangkat lunak, khususnya backend dan full-stack web. Berpengalaman menggunakan Java Spring Boot, React, dan REST API melalui proyek serta magang, mulai dari perancangan, implementasi, hingga integrasi sistem. Berkomitmen untuk terus belajar dan membangun solusi perangkat lunak yang bermanfaat bagi pengguna.",
      "contact.email": "Hubungi saya",
      "contact.resume": "Resume",
      "contact.socials": "Socials",
      "sections.projects": "Proyek",
      "sections.achievements": "Pencapaian",
      "card.viewDetails": "Lihat detail \u2192",
      "detail.badgeProject": "Proyek",
      "detail.badgeAchievement": "Pencapaian",
      "detail.description": "Deskripsi",
      "detail.techStack": "Tech Stack",
      "detail.repo": "Lihat Repository GitHub \u2197",
      "detail.websiteFallback": "Kunjungi Website",
      "detail.notFoundTitle": "Konten tidak ditemukan",
      "detail.notFoundDesc": "Slug yang kamu buka tidak tersedia di portofolio ini.",
      "detail.backHome": "\u2190 Kembali ke beranda",
      "footer.location": "Bandung, Jawa Barat, Indonesia",
      "theme.toLight": "Ganti ke tema terang",
      "theme.toDark": "Ganti ke tema gelap",
      "lang.switchTitle": "Ganti bahasa ke English",
      "cmd.navGroup": "Navigasi",
      "cmd.actionsGroup": "Aksi Cepat",
      "cmd.socialsGroup": "Socials",
      "cmd.homeHint": "Halaman utama",
      "cmd.projectsHint": "Daftar karya",
      "cmd.achievementsHint": "Penghargaan & kompetisi",
      "cmd.downloadResume": "Unduh Resume",
      "cmd.copyEmail": "Salin Email",
      "cmd.toggleTheme": "Ganti Tema (Gelap / Terang)",
      "cmd.toggleLang": "Ganti Bahasa (ID / EN)",
      "cmd.themeHint": "Tema",
      "cmd.langHint": "Bahasa",
      "cmd.placeholder": "Cari proyek, pencapaian, atau aksi...",
      "cmd.empty": "Tidak ada hasil yang cocok.",
      "toast.resume": "Mengunduh resume...",
      "toast.emailCopied": "Email disalin: ",
      "cover.hint": "Klik untuk melompat!"
    }
  };

  function getSavedLang() {
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "id") return saved;
    } catch (e) { }
    return "en";
  }

  var currentLang = getSavedLang();

  window.getLang = function () {
    return currentLang;
  };

  window.t = function (key) {
    var table = DICT[currentLang] || DICT.en;
    return table[key] !== undefined ? table[key] : (DICT.en[key] || key);
  };

  window.pickLang = function (val) {
    if (val && typeof val === "object") {
      return val[currentLang] || val.en || val.id || "";
    }
    return val || "";
  };

  function applyDomTranslations() {
    document.documentElement.lang = currentLang;

    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      node.textContent = window.t(key);
    });

    var coverWrap = document.querySelector(".profile-cover-wrap");
    if (coverWrap) coverWrap.setAttribute("title", window.t("cover.hint"));

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = currentLang.toUpperCase();
      langBtn.setAttribute("title", window.t("lang.switchTitle"));
      langBtn.setAttribute("aria-label", window.t("lang.switchTitle"));
    }
  }

  window.setLang = function (next) {
    if (next !== "en" && next !== "id") return;
    currentLang = next;
    try { localStorage.setItem("lang", next); } catch (e) { }
    applyDomTranslations();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: currentLang } }));
  };

  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      window.setLang(currentLang === "en" ? "id" : "en");
    });
  }

  applyDomTranslations();
})();
