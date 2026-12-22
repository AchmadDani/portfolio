// Generator Surat Lamaran Kerja (SLK Formal) & Cover Letter (Naratif) dalam bahasa ID & EN.
// Mendukung live preview A4, edit paragraf, cetak ke PDF A4 bersih, download .DOC, dan salin teks.
(function () {
  "use strict";

  var MONTHS = {
    id: [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ],
    en: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ]
  };

  var SIGNATURE_PATH = "../assets/img/signature.png";
  var signatureDataUrl = null;

  var UI = {
    id: {
      subtitle: "Ubah tanggal, perusahaan, dan posisi lalu cetak ke PDF A4 atau salin teksnya.",
      tabSlkTitle: "SLK Formal",
      tabSlkSub: "Dengan biodata",
      tabCoverTitle: "Cover Letter",
      tabCoverSub: "Naratif & proyek",
      city: "Kota",
      date: "Tanggal",
      company: "Nama Perusahaan Tujuan",
      position: "Posisi yang Dilamar",
      subject: "Perihal",
      subjectHint: "(opsional, otomatis ikut posisi)",
      recipient: "Ditujukan Kepada",
      industry: "Bidang Industri",
      industryHint: "(opsional)",
      industryPh: "contoh: industri asuransi jiwa (kosongkan jika tidak perlu)",
      learn: "Teknologi Tambahan Siap Dipelajari",
      learnHint: "(opsional)",
      learnPh: "contoh: MS SQL Server (kosongkan jika tidak perlu)",
      signature: "Sertakan gambar tanda tangan",
      accordion: "Sesuaikan Biodata & Isi Paragraf",
      resetBtn: "Reset paragraf ke default",
      copyBtn: "Copy Teks",
      previewLabel: "Pratinjau A4",
      tipHtml: "Tip PDF: Di jendela Print pilih <strong>Save as PDF</strong>, ukuran kertas <strong>A4</strong>, dan matikan opsi <em>Headers and footers</em> agar hasil bersih 1 halaman.",
      toastReset: "Paragraf dikembalikan ke default",
      toastCopied: "Teks surat berhasil disalin",
      toastCopyFail: "Gagal menyalin ke clipboard",
      toastDoc: "Mengunduh ",
      defaultRecipient: "Yth. Tim Rekrutmen",
      defaultBirth: "Waringinsari Timur, 01 Maret 2005",
      defaultEducation: "D3 Rekayasa Perangkat Lunak Aplikasi",
      examplePrefix: "contoh: ",
      subjectLabel: "Perihal",
      placeLine: "di tempat",
      salutation: "Dengan hormat,",
      biodataIntro: "Saya yang bertanda tangan di bawah ini:",
      biodataLabels: [
        "Nama",
        "Tempat, Tanggal Lahir",
        "Alamat",
        "Pendidikan terakhir",
        "Institusi",
        "No. Telepon/WhatsApp",
        "Email"
      ],
      closingSlk: "Hormat saya",
      closingCover: "Hormat saya,"
    },
    en: {
      subtitle: "Update the date, company, and role, then export to a clean A4 PDF or copy the text.",
      tabSlkTitle: "Formal Letter",
      tabSlkSub: "With personal details",
      tabCoverTitle: "Cover Letter",
      tabCoverSub: "Narrative & projects",
      city: "City",
      date: "Date",
      company: "Target Company",
      position: "Position Applied For",
      subject: "Subject",
      subjectHint: "(optional, auto-filled from role)",
      recipient: "Recipient",
      industry: "Company Industry",
      industryHint: "(optional)",
      industryPh: "e.g., life insurance industry (leave blank if not needed)",
      learn: "Additional Tech Eager to Learn",
      learnHint: "(optional)",
      learnPh: "e.g., MS SQL Server (leave blank if not needed)",
      signature: "Include signature image",
      accordion: "Customize Details & Paragraphs",
      resetBtn: "Reset paragraphs to default",
      copyBtn: "Copy Text",
      previewLabel: "A4 Preview",
      tipHtml: "PDF Tip: In the Print dialog choose <strong>Save as PDF</strong>, paper size <strong>A4</strong>, and disable <em>Headers and footers</em> for a clean 1-page output.",
      toastReset: "Paragraphs reset to default",
      toastCopied: "Letter text copied to clipboard",
      toastCopyFail: "Failed to copy to clipboard",
      toastDoc: "Downloading ",
      defaultRecipient: "Hiring Team",
      defaultBirth: "Waringinsari Timur, March 1, 2005",
      defaultEducation: "Diploma (D3) in Application Software Engineering",
      examplePrefix: "e.g., ",
      subjectLabel: "Subject",
      placeLine: "",
      salutation: "Dear Hiring Team,",
      biodataIntro: "Please find my personal details below:",
      biodataLabels: [
        "Full Name",
        "Place & Date of Birth",
        "Address",
        "Education",
        "University",
        "Phone / WhatsApp",
        "Email"
      ],
      closingSlk: "Sincerely,",
      closingCover: "Sincerely,"
    }
  };

  // Default paragraf untuk ID (persis acuan gambar) dan EN (terjemahan profesional alami).
  var DEFAULTS = {
    id: {
      slk: {
        company: "PT Kinarya Alihdaya Mandiri",
        position: "Web Developer",
        subjectPlaceholder: "Lamaran kerja Web Developer / Programmer",
        paragraphs: [
          {
            label: "Paragraf Pembuka",
            text: "Sehubungan dengan informasi mengenai kesempatan kerja sebagai {{position}} di {{company}}, saya bermaksud mengajukan lamaran untuk posisi tersebut."
          },
          {
            label: "Paragraf Pengalaman & Skill",
            text: "Saya memiliki pengalaman dalam pengembangan aplikasi web, khususnya pada sisi backend menggunakan Java dan Spring Boot. Saya pernah terlibat dalam pengembangan REST API untuk sistem HRIS dan aplikasi pemesanan makanan, termasuk implementasi autentikasi dan otorisasi serta integrasi database. Saya juga memiliki pemahaman mengenai pengembangan frontend menggunakan HTML, CSS, JavaScript, dan React.js, serta pengelolaan database relational seperti MySQL dan PostgreSQL dengan SQL. Selain itu, saya terbiasa menggunakan Git sebagai version control dalam proses pengembangan aplikasi."
          },
          {
            label: "Paragraf Soft Skill & Kontribusi",
            text: "Saya memiliki kemampuan problem solving, mampu bekerja secara individu maupun dalam tim, serta memiliki pemahaman mengenai proses pengembangan aplikasi mulai dari perancangan, implementasi, hingga pengujian. Saya juga memiliki kemauan untuk terus belajar dan beradaptasi dengan kebutuhan teknologi. Dengan kemampuan dan pengalaman tersebut, saya berharap dapat berkontribusi dalam pengembangan aplikasi web di {{company}}."
          },
          {
            label: "Paragraf Lampiran",
            text: "Sebagai bahan pertimbangan, saya melampirkan CV, portofolio, dan dokumen pendukung lainnya sesuai dengan persyaratan yang ditentukan."
          },
          {
            label: "Paragraf Penutup",
            text: "Demikian surat lamaran ini saya sampaikan. Besar harapan saya untuk dapat diberikan kesempatan mengikuti proses seleksi. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih."
          }
        ]
      },
      cover: {
        company: "PT Mitra Talenta Grup",
        position: "Junior Fullstack Developer",
        subjectPlaceholder: "Lamaran kerja Junior Fullstack Developer",
        paragraphs: [
          {
            label: "Paragraf Pembuka & Pendidikan",
            text: "Melalui informasi lowongan yang saya temukan, saya bermaksud mengajukan lamaran untuk posisi {{position}} {{industryClause}}. Saat ini saya merupakan mahasiswa S1 Informatika yang telah menyelesaikan sidang Tugas Akhir dan sedang menunggu proses yudisium. Sebelumnya, saya telah menyelesaikan D3 Rekayasa Perangkat Lunak Aplikasi di Universitas Telkom dengan IPK 3.86 (Cum Laude)."
          },
          {
            label: "Paragraf Pengalaman Kerja",
            text: "Saya memiliki pengalaman sekitar 11 bulan sebagai Full Stack Developer di Padepokan Tujuh Sembilan (Agustus 2024 \u2013 Juni 2025). Pada posisi tersebut, saya mengembangkan RESTful API untuk sistem HRIS berbasis microservices menggunakan Java Spring Boot, serta mengimplementasikan autentikasi dan otorisasi menggunakan JWT dan Spring Security. Saya juga terbiasa menggunakan Node.js dan Express.js, serta bekerja dengan basis data relasional seperti MySQL dan PostgreSQL melalui Spring Data JPA dan Prisma.{{learnSentence}}"
          },
          {
            label: "Paragraf Proyek Relevan",
            text: "Selain pengalaman kerja, saya telah membangun beberapa proyek yang relevan dengan kebutuhan posisi ini. Pada proyek Smart Mocaf App bersama PT Telkom Indonesia, saya membangun platform monitoring end-to-end dengan Next.js dan TypeScript, merancang skema basis data PostgreSQL menggunakan Prisma, serta mengintegrasikan protokol MQTT untuk memproses data sensor secara real-time; proyek ini meraih Juara 2 dan mendapat pendanaan Rp15.000.000. Saya juga mengembangkan aplikasi pemesanan makanan berbasis web menggunakan React.js dan Spring Boot, termasuk REST API untuk manajemen pengguna, katalog makanan, keranjang, dan riwayat pesanan, dengan autentikasi JWT."
          },
          {
            label: "Paragraf Keahlian Posisi",
            text: "Saya memiliki kemampuan frontend untuk posisi {{position}} menggunakan HTML, CSS, Bootstrap, React.js, dan Tailwind CSS, termasuk membangun antarmuka responsif dan validasi form. Saya juga memahami perancangan REST API, autentikasi dan otorisasi, serta pengelolaan basis data."
          },
          {
            label: "Paragraf Penutup",
            text: "Sebagai bahan pertimbangan, saya melampirkan CV, portofolio, dan dokumen pendukung lainnya. Saya sangat berharap dapat diberikan kesempatan untuk mengikuti proses seleksi dan berkontribusi dalam pengembangan produk digital perusahaan. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih."
          }
        ]
      }
    },
    en: {
      slk: {
        company: "PT Kinarya Alihdaya Mandiri",
        position: "Web Developer",
        subjectPlaceholder: "Job Application for Web Developer",
        paragraphs: [
          {
            label: "Opening Paragraph",
            text: "In response to the job opening for the {{position}} position at {{company}}, I would like to submit my application for this role."
          },
          {
            label: "Experience & Technical Skills",
            text: "I have hands-on experience in web application development, particularly on the backend using Java and Spring Boot. I have been involved in developing REST APIs for an HRIS platform and a food ordering application, including authentication, authorization, and database integration. I also have a solid understanding of frontend development using HTML, CSS, JavaScript, and React.js, as well as relational database management with MySQL and PostgreSQL using SQL. In addition, I am accustomed to using Git for version control throughout the software development workflow."
          },
          {
            label: "Soft Skills & Contribution",
            text: "I possess strong problem-solving skills, work effectively both independently and within a team, and understand the software development lifecycle from design and implementation to testing. I am eager to keep learning and adapting to new technologies. With these skills and experiences, I hope to contribute to web application development at {{company}}."
          },
          {
            label: "Attachments",
            text: "For your consideration, I have attached my resume, portfolio, and supporting documents as required."
          },
          {
            label: "Closing Paragraph",
            text: "Thank you for your time and consideration. I would welcome the opportunity to participate in the selection process and further discuss how I can contribute to your team."
          }
        ]
      },
      cover: {
        company: "PT Mitra Talenta Grup",
        position: "Junior Fullstack Developer",
        subjectPlaceholder: "Job Application for Junior Fullstack Developer",
        paragraphs: [
          {
            label: "Opening & Education",
            text: "I am writing to express my interest in the {{position}} position {{industryClause}}. I am currently a final-year undergraduate Informatics student who has completed my thesis defense and am awaiting graduation. Previously, I completed a Diploma (D3) in Application Software Engineering at Telkom University with a GPA of 3.86 (Cum Laude)."
          },
          {
            label: "Work Experience",
            text: "I have approximately 11 months of experience as a Full Stack Developer at Padepokan Tujuh Sembilan (August 2024 - June 2025). In that role, I developed microservices-based RESTful APIs for an HRIS system using Java Spring Boot and implemented authentication and authorization using JWT and Spring Security. I am also experienced with Node.js and Express.js, and work with relational databases such as MySQL and PostgreSQL through Spring Data JPA and Prisma.{{learnSentence}}"
          },
          {
            label: "Relevant Projects",
            text: "Beyond my work experience, I have built several projects relevant to this role. In the Smart Mocaf App project with PT Telkom Indonesia, I built an end-to-end monitoring platform using Next.js and TypeScript, designed a PostgreSQL schema with Prisma, and integrated the MQTT protocol to process real-time sensor data; this project won 2nd Place and received IDR 15,000,000 in funding. I also developed a web-based food ordering application using React.js and Spring Boot, including REST APIs for user management, menu catalog, cart, and order history with JWT authentication."
          },
          {
            label: "Role-Specific Skills",
            text: "I have frontend development skills for the {{position}} position using HTML, CSS, Bootstrap, React.js, and Tailwind CSS, including building responsive interfaces and form validation. I also understand REST API design, authentication and authorization, and database management."
          },
          {
            label: "Closing Paragraph",
            text: "For your consideration, I have attached my resume, portfolio, and supporting documents. I sincerely hope for the opportunity to join the selection process and contribute to building impactful digital products at your company. Thank you very much for your time and attention."
          }
        ]
      }
    }
  };

  function cloneDefaults(lang, tpl) {
    return DEFAULTS[lang][tpl].paragraphs.map(function (p) { return p.text; });
  }

  var state = {
    lang: "id",
    template: "slk",
    customParagraphs: {
      id: { slk: cloneDefaults("id", "slk"), cover: cloneDefaults("id", "cover") },
      en: { slk: cloneDefaults("en", "slk"), cover: cloneDefaults("en", "cover") }
    }
  };

  // Elemen DOM
  var langBtns = document.querySelectorAll(".slk-lang-btn");
  var tabBtns = document.querySelectorAll(".template-tab");
  var fCity = document.getElementById("f-city");
  var fDate = document.getElementById("f-date");
  var fCompany = document.getElementById("f-company");
  var fPosition = document.getElementById("f-position");
  var fSubject = document.getElementById("f-subject");
  var fRecipient = document.getElementById("f-recipient");
  var fIndustry = document.getElementById("f-industry");
  var fLearn = document.getElementById("f-learn");
  var fSignature = document.getElementById("f-signature");

  var bName = document.getElementById("b-name");
  var bBirth = document.getElementById("b-birth");
  var bAddress = document.getElementById("b-address");
  var bEducation = document.getElementById("b-education");
  var bInstitution = document.getElementById("b-institution");
  var bPhone = document.getElementById("b-phone");
  var bEmail = document.getElementById("b-email");

  var coverOnlyWrap = document.getElementById("cover-only-fields");
  var biodataWrap = document.getElementById("biodata-fields");
  var paragraphWrap = document.getElementById("paragraph-fields");
  var paperEl = document.getElementById("letter-paper");
  var filenameEl = document.getElementById("preview-filename");

  var btnPrint = document.getElementById("btn-print");
  var btnDoc = document.getElementById("btn-doc");
  var btnCopy = document.getElementById("btn-copy");
  var btnResetBody = document.getElementById("btn-reset-body");

  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "site-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-shown");
    }, 2200);
  }

  function todayIso() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatDate(iso, lang) {
    if (!iso) return "";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var day = parseInt(parts[2], 10);
    var monthIdx = parseInt(parts[1], 10) - 1;
    var year = parts[0];
    var monthName = (MONTHS[lang] && MONTHS[lang][monthIdx]) || parts[1];
    return lang === "en"
      ? monthName + " " + day + ", " + year
      : day + " " + monthName + " " + year;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeFilenamePart(str) {
    return (str || "").trim().replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, " ");
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function applyUiLanguage() {
    var lang = state.lang;
    var u = UI[lang];
    var def = DEFAULTS[lang][state.template];

    document.documentElement.lang = lang;
    setText("slk-subtitle", u.subtitle);
    setText("tab-slk-title", u.tabSlkTitle);
    setText("tab-slk-sub", u.tabSlkSub);
    setText("tab-cover-title", u.tabCoverTitle);
    setText("tab-cover-sub", u.tabCoverSub);
    setText("lbl-city", u.city);
    setText("lbl-date", u.date);
    setText("lbl-company", u.company);
    setText("lbl-position", u.position);
    setText("lbl-subject", u.subject);
    setText("lbl-subject-hint", u.subjectHint);
    setText("lbl-recipient", u.recipient);
    setText("lbl-industry", u.industry);
    setText("lbl-industry-hint", u.industryHint);
    setText("lbl-learn", u.learn);
    setText("lbl-learn-hint", u.learnHint);
    setText("lbl-signature", u.signature);
    setText("lbl-accordion", u.accordion);
    setText("btn-reset-body", u.resetBtn);
    setText("lbl-copy", u.copyBtn);
    setText("lbl-preview", u.previewLabel);

    var tipEl = document.getElementById("slk-tip");
    if (tipEl) tipEl.innerHTML = u.tipHtml;

    fCompany.placeholder = u.examplePrefix + def.company;
    fPosition.placeholder = u.examplePrefix + def.position;
    fSubject.placeholder = u.examplePrefix + def.subjectPlaceholder;
    fIndustry.placeholder = u.industryPh;
    fLearn.placeholder = u.learnPh;
  }

  function getValues() {
    var lang = state.lang;
    var tpl = state.template;
    var u = UI[lang];
    var def = DEFAULTS[lang][tpl];

    var city = (fCity.value || "").trim() || "Bandung";
    var dateStr = formatDate(fDate.value || todayIso(), lang);
    var company = (fCompany.value || "").trim() || def.company;
    var position = (fPosition.value || "").trim() || def.position;
    var recipient = (fRecipient.value || "").trim() || u.defaultRecipient;
    var customSubject = (fSubject.value || "").trim();
    var subject = customSubject || (lang === "en" ? "Job Application for " + position : "Lamaran kerja " + position);

    var industryRaw = (fIndustry.value || "").trim();
    var industryClause;
    if (lang === "en") {
      industryClause = industryRaw
        ? "at " + company + " in the " + industryRaw
        : "at " + company;
    } else {
      industryClause = industryRaw
        ? "di perusahaan Bapak/Ibu yang bergerak di " + industryRaw
        : "di " + company;
    }

    var learnRaw = (fLearn.value || "").trim();
    var learnSentence = "";
    if (learnRaw) {
      learnSentence = lang === "en"
        ? " I am also ready and eager to learn " + learnRaw + " used within your team's environment."
        : " Saya siap mempelajari " + learnRaw + " yang digunakan dalam lingkungan kerja tim.";
    }

    var name = (bName.value || "").trim() || "Achmad Dani Saputra";
    var biodataValues = [
      name,
      (bBirth.value || "").trim(),
      (bAddress.value || "").trim(),
      (bEducation.value || "").trim(),
      (bInstitution.value || "").trim(),
      (bPhone.value || "").trim(),
      (bEmail.value || "").trim()
    ];
    var biodata = u.biodataLabels.map(function (lbl, idx) {
      return [lbl, biodataValues[idx]];
    });

    var paragraphs = state.customParagraphs[lang][tpl].map(function (raw) {
      return raw
        .replace(/\{\{company\}\}/g, company)
        .replace(/\{\{position\}\}/g, position)
        .replace(/\{\{industryClause\}\}/g, industryClause)
        .replace(/\{\{learnSentence\}\}/g, learnSentence);
    });

    var posPart = sanitizeFilenamePart(position);
    var compPart = sanitizeFilenamePart(company);
    var namePart = sanitizeFilenamePart(name);
    var baseFile;
    if (lang === "en") {
      baseFile = tpl === "slk"
        ? "Application_Letter_" + namePart.replace(/\s+/g, "_") + "_" + posPart.replace(/\s+/g, "_")
        : "Cover_Letter_" + namePart.replace(/\s+/g, "_") + "_" + posPart.replace(/\s+/g, "_");
    } else {
      baseFile = tpl === "slk"
        ? "SLK_" + namePart + "_" + posPart + (compPart ? "_" + compPart : "")
        : "Cover_Letter_" + namePart.replace(/\s+/g, "_") + "_" + posPart.replace(/\s+/g, "_");
    }

    var salutation = lang === "en"
      ? "Dear " + recipient.replace(/^dear\s+/i, "") + ","
      : u.salutation;

    return {
      lang: lang,
      tpl: tpl,
      ui: u,
      city: city,
      dateStr: dateStr,
      company: company,
      position: position,
      recipient: recipient,
      salutation: salutation,
      subject: subject,
      name: name,
      biodata: biodata,
      paragraphs: paragraphs,
      showSignature: fSignature.checked,
      baseFile: baseFile
    };
  }

  function renderParagraphEditors() {
    var lang = state.lang;
    var tpl = state.template;
    var defs = DEFAULTS[lang][tpl].paragraphs;
    var current = state.customParagraphs[lang][tpl];
    paragraphWrap.innerHTML = "";

    defs.forEach(function (def, idx) {
      var label = document.createElement("label");
      label.className = "field";

      var span = document.createElement("span");
      span.textContent = def.label;
      label.appendChild(span);

      var ta = document.createElement("textarea");
      ta.rows = idx === 1 || idx === 2 ? 4 : 3;
      ta.value = current[idx] || "";
      ta.addEventListener("input", function () {
        state.customParagraphs[lang][tpl][idx] = ta.value;
        renderPreview();
      });
      label.appendChild(ta);

      paragraphWrap.appendChild(label);
    });
  }

  function renderPreview() {
    var v = getValues();
    filenameEl.textContent = v.baseFile + ".pdf";

    var html = [];
    html.push('<p class="letter-date">' + escapeHtml(v.city) + ", " + escapeHtml(v.dateStr) + "</p>");
    html.push(
      '<div class="letter-subject">' +
        "<span>" + escapeHtml(v.ui.subjectLabel) + "</span><span>:</span><span>" + escapeHtml(v.subject) + "</span>" +
      "</div>"
    );
    html.push(
      '<div class="letter-recipient">' +
        "<p>" + escapeHtml(v.recipient) + "</p>" +
        "<p>" + escapeHtml(v.company) + "</p>" +
        (v.ui.placeLine ? "<p>" + escapeHtml(v.ui.placeLine) + "</p>" : "") +
      "</div>"
    );
    html.push('<p class="letter-salutation">' + escapeHtml(v.salutation) + "</p>");

    if (v.tpl === "slk") {
      html.push('<p class="letter-p">' + escapeHtml(v.paragraphs[0]) + "</p>");
      html.push('<p class="letter-p">' + escapeHtml(v.ui.biodataIntro) + "</p>");
      html.push('<table class="letter-biodata"><tbody>');
      v.biodata.forEach(function (row) {
        if (!row[1]) return;
        html.push(
          "<tr><td>" + escapeHtml(row[0]) + "</td><td>:</td><td>" + escapeHtml(row[1]) + "</td></tr>"
        );
      });
      html.push("</tbody></table>");

      for (var i = 1; i < v.paragraphs.length; i++) {
        if (v.paragraphs[i].trim()) {
          html.push('<p class="letter-p">' + escapeHtml(v.paragraphs[i]) + "</p>");
        }
      }

      html.push('<div class="letter-sign letter-sign--right">');
      html.push("<p>" + escapeHtml(v.ui.closingSlk) + "</p>");
      if (v.showSignature) {
        html.push('<img class="letter-sign-img" src="' + SIGNATURE_PATH + '" alt="Signature ' + escapeHtml(v.name) + '">');
      } else {
        html.push('<div class="letter-sign-space"></div>');
      }
      html.push('<p class="letter-sign-name">' + escapeHtml(v.name) + "</p>");
      html.push("</div>");
    } else {
      v.paragraphs.forEach(function (p) {
        if (p.trim()) {
          html.push('<p class="letter-p">' + escapeHtml(p) + "</p>");
        }
      });

      html.push('<div class="letter-sign letter-sign--left">');
      html.push("<p>" + escapeHtml(v.ui.closingCover) + "</p>");
      if (v.showSignature) {
        html.push('<img class="letter-sign-img" src="' + SIGNATURE_PATH + '" alt="Signature ' + escapeHtml(v.name) + '">');
      } else {
        html.push('<div class="letter-sign-space"></div>');
      }
      html.push('<p class="letter-sign-name">' + escapeHtml(v.name) + "</p>");
      html.push("</div>");
    }

    paperEl.innerHTML = html.join("\n");
  }

  function buildPlainText() {
    var v = getValues();
    var lines = [];
    lines.push(v.city + ", " + v.dateStr);
    lines.push("");
    lines.push(v.ui.subjectLabel + " : " + v.subject);
    lines.push("");
    lines.push(v.recipient);
    lines.push(v.company);
    if (v.ui.placeLine) lines.push(v.ui.placeLine);
    lines.push("");
    lines.push(v.salutation);
    lines.push("");

    if (v.tpl === "slk") {
      lines.push(v.paragraphs[0]);
      lines.push("");
      lines.push(v.ui.biodataIntro);
      v.biodata.forEach(function (row) {
        if (row[1]) lines.push(row[0] + " : " + row[1]);
      });
      lines.push("");
      for (var i = 1; i < v.paragraphs.length; i++) {
        if (v.paragraphs[i].trim()) {
          lines.push(v.paragraphs[i]);
          lines.push("");
        }
      }
      lines.push(v.ui.closingSlk);
      lines.push("");
      lines.push(v.name);
    } else {
      v.paragraphs.forEach(function (p) {
        if (p.trim()) {
          lines.push(p);
          lines.push("");
        }
      });
      lines.push(v.ui.closingCover);
      lines.push("");
      lines.push(v.name);
    }

    return lines.join("\n");
  }

  function preloadSignatureDataUrl() {
    var img = new Image();
    img.onload = function () {
      try {
        var c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext("2d").drawImage(img, 0, 0);
        signatureDataUrl = c.toDataURL("image/png");
      } catch (e) {
        signatureDataUrl = null;
      }
    };
    img.src = SIGNATURE_PATH;
  }

  function downloadDoc() {
    var v = getValues();
    var signImgSrc = signatureDataUrl || SIGNATURE_PATH;
    var signBlock = v.showSignature
      ? '<img src="' + signImgSrc + '" height="54" style="height:54px;margin:4px 0;" alt="Signature"><br>'
      : '<br><br><br>';

    var bodyParts = [];
    bodyParts.push('<p style="text-align:right;margin:0 0 12pt;">' + escapeHtml(v.city) + ", " + escapeHtml(v.dateStr) + "</p>");
    bodyParts.push(
      '<table style="border-collapse:collapse;margin:0 0 14pt;width:100%;"><tr>' +
      '<td style="width:125pt;vertical-align:top;">' + escapeHtml(v.ui.subjectLabel) + "</td>" +
      '<td style="width:10pt;vertical-align:top;">:</td>' +
      '<td style="vertical-align:top;">' + escapeHtml(v.subject) + "</td></tr></table>"
    );
    bodyParts.push(
      '<p style="margin:0 0 14pt;">' +
      escapeHtml(v.recipient) + "<br>" +
      escapeHtml(v.company) +
      (v.ui.placeLine ? "<br>" + escapeHtml(v.ui.placeLine) : "") +
      "</p>"
    );
    bodyParts.push('<p style="margin:0 0 10pt;">' + escapeHtml(v.salutation) + "</p>");

    if (v.tpl === "slk") {
      bodyParts.push('<p style="margin:0 0 10pt;text-align:justify;">' + escapeHtml(v.paragraphs[0]) + "</p>");
      bodyParts.push('<p style="margin:0 0 6pt;">' + escapeHtml(v.ui.biodataIntro) + "</p>");
      bodyParts.push('<table style="border-collapse:collapse;margin:0 0 12pt;width:100%;">');
      v.biodata.forEach(function (row) {
        if (!row[1]) return;
        bodyParts.push(
          '<tr><td style="width:125pt;padding:1pt 0;vertical-align:top;">' + escapeHtml(row[0]) +
          '</td><td style="width:10pt;padding:1pt 0;vertical-align:top;">:</td><td style="padding:1pt 0;vertical-align:top;">' +
          escapeHtml(row[1]) + "</td></tr>"
        );
      });
      bodyParts.push("</table>");
      for (var i = 1; i < v.paragraphs.length; i++) {
        if (v.paragraphs[i].trim()) {
          bodyParts.push('<p style="margin:0 0 10pt;text-align:justify;">' + escapeHtml(v.paragraphs[i]) + "</p>");
        }
      }
      bodyParts.push(
        '<table style="width:100%;margin-top:18pt;"><tr><td style="width:65%;"></td>' +
        '<td style="text-align:center;">' + escapeHtml(v.ui.closingSlk) + "<br>" + signBlock +
        "<strong>" + escapeHtml(v.name) + "</strong></td></tr></table>"
      );
    } else {
      v.paragraphs.forEach(function (p) {
        if (p.trim()) {
          bodyParts.push('<p style="margin:0 0 10pt;text-align:justify;">' + escapeHtml(p) + "</p>");
        }
      });
      bodyParts.push(
        '<p style="margin-top:16pt;">' + escapeHtml(v.ui.closingCover) + "<br>" + signBlock +
        "<strong>" + escapeHtml(v.name) + "</strong></p>"
      );
    }

    var docHtml =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" ' +
      'xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      "<head><meta charset=\"utf-8\"><style>" +
      "@page Section1 { size: 21cm 29.7cm; margin: 1.8cm 2cm; }" +
      "div.Section1 { page: Section1; }" +
      "body { font-family: 'Times New Roman', serif; font-size: 11.5pt; line-height: 1.45; color: #111; }" +
      "</style></head><body><div class=\"Section1\">" +
      bodyParts.join("") +
      "</div></body></html>";

    var blob = new Blob(["\ufeff", docHtml], { type: "application/msword;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = v.baseFile + ".doc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast(v.ui.toastDoc + v.baseFile + ".doc");
  }

  function switchLanguage(nextLang) {
    if (nextLang !== "id" && nextLang !== "en") return;
    var prevLang = state.lang;
    state.lang = nextLang;

    // Ganti nilai default input otomatis jika belum diubah manual oleh user.
    if (fRecipient.value.trim() === UI[prevLang].defaultRecipient) {
      fRecipient.value = UI[nextLang].defaultRecipient;
    }
    if (bBirth.value.trim() === UI[prevLang].defaultBirth) {
      bBirth.value = UI[nextLang].defaultBirth;
    }
    if (bEducation.value.trim() === UI[prevLang].defaultEducation) {
      bEducation.value = UI[nextLang].defaultEducation;
    }

    langBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.lang === nextLang);
    });

    applyUiLanguage();
    renderParagraphEditors();
    renderPreview();
  }

  function switchTemplate(tpl) {
    state.template = tpl;
    tabBtns.forEach(function (btn) {
      var active = btn.dataset.template === tpl;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    coverOnlyWrap.hidden = tpl !== "cover";
    biodataWrap.hidden = tpl !== "slk";

    applyUiLanguage();
    renderParagraphEditors();
    renderPreview();
  }

  /* ---------- Event Listeners ---------- */
  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchLanguage(btn.dataset.lang);
    });
  });

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTemplate(btn.dataset.template);
    });
  });

  [
    fCity, fDate, fCompany, fPosition, fSubject, fRecipient,
    fIndustry, fLearn, fSignature,
    bName, bBirth, bAddress, bEducation, bInstitution, bPhone, bEmail
  ].forEach(function (input) {
    input.addEventListener("input", renderPreview);
    input.addEventListener("change", renderPreview);
  });

  btnResetBody.addEventListener("click", function () {
    var lang = state.lang;
    var tpl = state.template;
    state.customParagraphs[lang][tpl] = cloneDefaults(lang, tpl);
    renderParagraphEditors();
    renderPreview();
    showToast(UI[lang].toastReset);
  });

  btnPrint.addEventListener("click", function () {
    var v = getValues();
    var prevTitle = document.title;
    document.title = v.baseFile;
    window.print();
    setTimeout(function () { document.title = prevTitle; }, 400);
  });

  btnDoc.addEventListener("click", downloadDoc);

  btnCopy.addEventListener("click", function () {
    var u = UI[state.lang];
    var text = buildPlainText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(u.toastCopied);
      }, function () {
        showToast(u.toastCopyFail);
      });
    } else {
      showToast(u.toastCopyFail);
    }
  });

  /* ---------- Inisialisasi ---------- */
  fDate.value = todayIso();
  preloadSignatureDataUrl();
  switchTemplate("slk");
})();
