(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var grid = document.getElementById("project-grid");
  var dialog = document.getElementById("gallery");
  var titleEl = document.getElementById("gallery-title");
  var imgEl = document.getElementById("gallery-img");
  var capEl = document.getElementById("gallery-caption");
  var countEl = document.getElementById("gallery-count");
  var prevBtn = document.getElementById("gallery-prev");
  var nextBtn = document.getElementById("gallery-next");
  var closeBtn = document.getElementById("gallery-close");
  var themeBtn = document.getElementById("theme-toggle");

  var state = { project: null, index: 0 };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- Kartu proyek ---------- */
  function renderCards() {
    projects.forEach(function (p, pi) {
      var card = el("article", { class: "card" });

      var thumb = el("button", {
        class: "card-thumb",
        type: "button",
        "aria-label": "Buka galeri " + p.title
      });
      var cover = p.images[0];
      thumb.appendChild(el("img", {
        src: cover.src,
        alt: cover.caption,
        loading: "lazy"
      }));
      thumb.addEventListener("click", function () { openGallery(pi, 0); });
      card.appendChild(thumb);

      var body = el("div", { class: "card-body" });
      body.appendChild(el("h3", null, p.title));
      body.appendChild(el("p", null, p.description));

      if (p.highlight) body.appendChild(el("p", { class: "highlight" }, p.highlight));

      var tags = el("ul", { class: "tags" });
      p.tags.forEach(function (t) { tags.appendChild(el("li", null, t)); });
      body.appendChild(tags);

      var actions = el("div", { class: "card-actions" });
      var galleryBtn = el("button", { class: "link-btn", type: "button" },
        "Lihat galeri (" + p.images.length + ")");
      galleryBtn.addEventListener("click", function () { openGallery(pi, 0); });
      actions.appendChild(galleryBtn);

      if (p.repo) {
        actions.appendChild(el("a", {
          href: p.repo,
          target: "_blank",
          rel: "noopener",
          class: "repo-link"
        }, "GitHub \u2197"));
      }
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- Galeri ---------- */
  function showSlide() {
    var p = state.project;
    var img = p.images[state.index];
    titleEl.textContent = p.title;
    imgEl.src = img.src;
    imgEl.alt = img.caption;
    capEl.textContent = img.caption;
    countEl.textContent = (state.index + 1) + " / " + p.images.length;
    prevBtn.disabled = p.images.length < 2;
    nextBtn.disabled = p.images.length < 2;
  }

  function openGallery(pi, index) {
    state.project = projects[pi];
    state.index = index;
    showSlide();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function step(delta) {
    var n = state.project.images.length;
    state.index = (state.index + delta + n) % n;
    showSlide();
  }

  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });
  closeBtn.addEventListener("click", function () { dialog.close(); });

  // Klik di area backdrop (luar konten) untuk menutup.
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });

  // Navigasi keyboard di dalam galeri.
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Tema ---------- */
  function currentTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function syncThemeLabel() {
    // Label menampilkan tema yang akan diaktifkan jika diklik.
    themeBtn.textContent = currentTheme() === "dark" ? "light" : "dark";
  }

  themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeLabel();
  });

  renderCards();
  syncThemeLabel();
})();
