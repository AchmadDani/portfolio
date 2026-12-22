// Generator Surat Lamaran Kerja (SLK Formal) & Cover Letter (Naratif)
// Mendukung live preview A4, edit paragraf, cetak ke PDF A4 bersih, download .DOC, dan salin teks.
(function () {
  "use strict";

  var MONTHS_ID = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  var SIGNATURE_PATH = "../assets/img/signature.png";
  var signatureDataUrl = null;

  // Default paragraf persis seperti acuan gambar 1 (SLK Formal) & gambar 2 (Cover Letter).
  // Token {{company}}, {{position}}, {{industryClause}}, {{learnSentence}} otomatis terisi.
  var DEFAULTS = {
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
  };

  var state = {
    template: "slk",
    customParagraphs: {
      slk: DEFAULTS.slk.paragraphs.map(function (p) { return p.text; }),
      cover: DEFAULTS.cover.paragraphs.map(function (p) { return p.text; })
    }
  };

  // Elemen DOM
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

  function formatDateIndo(iso) {
    if (!iso) return "";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var day = parseInt(parts[2], 10);
    var monthIdx = parseInt(parts[1], 10) - 1;
    var year = parts[0];
    return day + " " + (MONTHS_ID[monthIdx] || parts[1]) + " " + year;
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

  function getValues() {
    var tpl = state.template;
    var def = DEFAULTS[tpl];
    var city = (fCity.value || "").trim() || "Bandung";
    var dateStr = formatDateIndo(fDate.value || todayIso());
    var company = (fCompany.value || "").trim() || def.company;
    var position = (fPosition.value || "").trim() || def.position;
    var recipient = (fRecipient.value || "").trim() || "Yth. Tim Rekrutmen";
    var customSubject = (fSubject.value || "").trim();
    var subject = customSubject || ("Lamaran kerja " + position);

    var industryRaw = (fIndustry.value || "").trim();
    var industryClause = industryRaw
      ? "di perusahaan Bapak/Ibu yang bergerak di " + industryRaw
      : "di " + company;

    var learnRaw = (fLearn.value || "").trim();
    var learnSentence = learnRaw
      ? " Saya siap mempelajari " + learnRaw + " yang digunakan dalam lingkungan kerja tim."
      : "";

    var name = (bName.value || "").trim() || "Achmad Dani Saputra";
    var biodata = [
      ["Nama", name],
      ["Tempat, Tanggal Lahir", (bBirth.value || "").trim()],
      ["Alamat", (bAddress.value || "").trim()],
      ["Pendidikan terakhir", (bEducation.value || "").trim()],
      ["Institusi", (bInstitution.value || "").trim()],
      ["No. Telepon/WhatsApp", (bPhone.value || "").trim()],
      ["Email", (bEmail.value || "").trim()]
    ];

    var paragraphs = state.customParagraphs[tpl].map(function (raw) {
      return raw
        .replace(/\{\{company\}\}/g, company)
        .replace(/\{\{position\}\}/g, position)
        .replace(/\{\{industryClause\}\}/g, industryClause)
        .replace(/\{\{learnSentence\}\}/g, learnSentence);
    });

    var posPart = sanitizeFilenamePart(position);
    var compPart = sanitizeFilenamePart(company);
    var baseFile = tpl === "slk"
      ? "SLK_" + sanitizeFilenamePart(name) + "_" + posPart + (compPart ? "_" + compPart : "")
      : "Cover_Letter_" + sanitizeFilenamePart(name).replace(/\s+/g, "_") + "_" + posPart.replace(/\s+/g, "_");

    return {
      tpl: tpl,
      city: city,
      dateStr: dateStr,
      company: company,
      position: position,
      recipient: recipient,
      subject: subject,
      name: name,
      biodata: biodata,
      paragraphs: paragraphs,
      showSignature: fSignature.checked,
      baseFile: baseFile
    };
  }

  function renderParagraphEditors() {
    var tpl = state.template;
    var defs = DEFAULTS[tpl].paragraphs;
    var current = state.customParagraphs[tpl];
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
        state.customParagraphs[tpl][idx] = ta.value;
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
        "<span>Perihal</span><span>:</span><span>" + escapeHtml(v.subject) + "</span>" +
      "</div>"
    );
    html.push(
      '<div class="letter-recipient">' +
        "<p>" + escapeHtml(v.recipient) + "</p>" +
        "<p>" + escapeHtml(v.company) + "</p>" +
        "<p>di tempat</p>" +
      "</div>"
    );
    html.push('<p class="letter-salutation">Dengan hormat,</p>');

    if (v.tpl === "slk") {
      html.push('<p class="letter-p">' + escapeHtml(v.paragraphs[0]) + "</p>");
      html.push('<p class="letter-p">Saya yang bertanda tangan di bawah ini:</p>');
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
      html.push("<p>Hormat saya</p>");
      if (v.showSignature) {
        html.push('<img class="letter-sign-img" src="' + SIGNATURE_PATH + '" alt="Tanda tangan ' + escapeHtml(v.name) + '">');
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
      html.push("<p>Hormat saya,</p>");
      if (v.showSignature) {
        html.push('<img class="letter-sign-img" src="' + SIGNATURE_PATH + '" alt="Tanda tangan ' + escapeHtml(v.name) + '">');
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
    lines.push("Perihal : " + v.subject);
    lines.push("");
    lines.push(v.recipient);
    lines.push(v.company);
    lines.push("di tempat");
    lines.push("");
    lines.push("Dengan hormat,");
    lines.push("");

    if (v.tpl === "slk") {
      lines.push(v.paragraphs[0]);
      lines.push("");
      lines.push("Saya yang bertanda tangan di bawah ini:");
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
      lines.push("Hormat saya,");
      lines.push("");
      lines.push(v.name);
    } else {
      v.paragraphs.forEach(function (p) {
        if (p.trim()) {
          lines.push(p);
          lines.push("");
        }
      });
      lines.push("Hormat saya,");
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
      '<td style="width:125pt;vertical-align:top;">Perihal</td>' +
      '<td style="width:10pt;vertical-align:top;">:</td>' +
      '<td style="vertical-align:top;">' + escapeHtml(v.subject) + "</td></tr></table>"
    );
    bodyParts.push(
      '<p style="margin:0 0 14pt;">' +
      escapeHtml(v.recipient) + "<br>" +
      escapeHtml(v.company) + "<br>di tempat</p>"
    );
    bodyParts.push('<p style="margin:0 0 10pt;">Dengan hormat,</p>');

    if (v.tpl === "slk") {
      bodyParts.push('<p style="margin:0 0 10pt;text-align:justify;">' + escapeHtml(v.paragraphs[0]) + "</p>");
      bodyParts.push('<p style="margin:0 0 6pt;">Saya yang bertanda tangan di bawah ini:</p>');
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
        '<td style="text-align:center;">Hormat saya<br>' + signBlock +
        "<strong>" + escapeHtml(v.name) + "</strong></td></tr></table>"
      );
    } else {
      v.paragraphs.forEach(function (p) {
        if (p.trim()) {
          bodyParts.push('<p style="margin:0 0 10pt;text-align:justify;">' + escapeHtml(p) + "</p>");
        }
      });
      bodyParts.push(
        '<p style="margin-top:16pt;">Hormat saya,<br>' + signBlock +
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
    showToast("Mengunduh " + v.baseFile + ".doc");
  }

  function switchTemplate(tpl) {
    state.template = tpl;
    tabBtns.forEach(function (btn) {
      var active = btn.dataset.template === tpl;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var def = DEFAULTS[tpl];
    fCompany.placeholder = "contoh: " + def.company;
    fPosition.placeholder = "contoh: " + def.position;
    fSubject.placeholder = "contoh: " + def.subjectPlaceholder;

    coverOnlyWrap.hidden = tpl !== "cover";
    biodataWrap.hidden = tpl !== "slk";

    renderParagraphEditors();
    renderPreview();
  }

  /* ---------- Event Listeners ---------- */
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
    var tpl = state.template;
    state.customParagraphs[tpl] = DEFAULTS[tpl].paragraphs.map(function (p) { return p.text; });
    renderParagraphEditors();
    renderPreview();
    showToast("Paragraf dikembalikan ke default");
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
    var text = buildPlainText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Teks surat berhasil disalin");
      }, function () {
        showToast("Gagal menyalin ke clipboard");
      });
    } else {
      showToast("Browser tidak mendukung salin otomatis");
    }
  });

  /* ---------- Inisialisasi ---------- */
  fDate.value = todayIso();
  preloadSignatureDataUrl();
  switchTemplate("slk");
})();
