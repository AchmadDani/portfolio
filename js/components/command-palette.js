// Command Palette mini (Ctrl+K / Cmd+K) untuk navigasi & aksi cepat (mendukung EN & ID).
(function () {
  "use strict";

  var isDetailPage = /detail\.html$/i.test(window.location.pathname);
  var homePrefix = isDetailPage ? "index.html" : "";
  var email = "achmaddani912@gmail.com";

  var dialog = null;
  var input = null;
  var listEl = null;
  var activeIdx = 0;
  var filtered = [];
  var toastTimer = null;

  function tr(key, fallback) {
    return typeof window.t === "function" ? window.t(key) : fallback;
  }

  function pick(val) {
    return typeof window.pickLang === "function" ? window.pickLang(val) : (val || "");
  }

  function track(eventName, data) {
    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track(eventName, data);
    }
  }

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

  function buildCommands() {
    var items = [
      {
        group: tr("cmd.navGroup", "Navigation"),
        title: tr("nav.home", "Home"),
        hint: tr("cmd.homeHint", "Top of page"),
        run: function () { window.location.href = homePrefix + "#top"; }
      },
      {
        group: tr("cmd.navGroup", "Navigation"),
        title: tr("nav.projects", "Projects"),
        hint: tr("cmd.projectsHint", "Featured work"),
        run: function () { window.location.href = homePrefix + "#projects"; }
      },
      {
        group: tr("cmd.navGroup", "Navigation"),
        title: tr("nav.achievements", "Achievements"),
        hint: tr("cmd.achievementsHint", "Awards & honors"),
        run: function () { window.location.href = homePrefix + "#achievements"; }
      },
      {
        group: tr("cmd.actionsGroup", "Quick Actions"),
        title: tr("cmd.downloadResume", "Download Resume"),
        hint: "PDF",
        run: function () {
          var a = document.createElement("a");
          a.href = "assets/docs/Achmad%20Dani%20Saputra_CV.pdf";
          a.download = "Achmad Dani Saputra_CV.pdf";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          track("download-resume", { via: "command-palette" });
          showToast(tr("toast.resume", "Downloading resume..."));
        }
      },
      {
        group: tr("cmd.actionsGroup", "Quick Actions"),
        title: tr("cmd.copyEmail", "Copy Email"),
        hint: email,
        run: function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(function () {
              track("copy-email", { via: "command-palette" });
              showToast(tr("toast.emailCopied", "Email copied: ") + email);
            }, function () {
              window.location.href = "mailto:" + email;
            });
          } else {
            window.location.href = "mailto:" + email;
          }
        }
      },
      {
        group: tr("cmd.actionsGroup", "Quick Actions"),
        title: tr("cmd.toggleTheme", "Toggle Theme (Dark / Light)"),
        hint: tr("cmd.themeHint", "Theme"),
        run: function () {
          var btn = document.getElementById("theme-toggle");
          if (btn) btn.click();
        }
      },
      {
        group: tr("cmd.actionsGroup", "Quick Actions"),
        title: tr("cmd.toggleLang", "Switch Language (EN / ID)"),
        hint: tr("cmd.langHint", "Language"),
        run: function () {
          var btn = document.getElementById("lang-toggle");
          if (btn) btn.click();
        }
      },
      {
        group: tr("cmd.socialsGroup", "Socials"),
        title: "GitHub",
        hint: "@AchmadDani",
        run: function () {
          track("click-social", { platform: "github", via: "command-palette" });
          window.open("https://github.com/AchmadDani", "_blank", "noopener");
        }
      },
      {
        group: tr("cmd.socialsGroup", "Socials"),
        title: "LinkedIn",
        hint: "achmad-dani-saputra",
        run: function () {
          track("click-social", { platform: "linkedin", via: "command-palette" });
          window.open("https://www.linkedin.com/in/achmad-dani-saputra/", "_blank", "noopener");
        }
      }
    ];

    (window.PROJECTS || []).forEach(function (p) {
      items.push({
        group: tr("sections.projects", "Projects"),
        title: pick(p.title),
        hint: (p.tags || []).slice(0, 2).join(", "),
        run: function () { window.location.href = "detail.html?slug=" + encodeURIComponent(p.id); }
      });
    });

    (window.ACHIEVEMENTS || []).forEach(function (a) {
      items.push({
        group: tr("sections.achievements", "Achievements"),
        title: pick(a.title),
        hint: a.urlLabel || "Details",
        run: function () { window.location.href = "detail.html?slug=" + encodeURIComponent(a.id); }
      });
    });

    return items;
  }

  function ensureDialog() {
    if (dialog) return;

    dialog = document.createElement("dialog");
    dialog.className = "cmd-palette";
    dialog.setAttribute("aria-label", "Command palette");

    dialog.innerHTML =
      '<div class="cmd-head">' +
        '<svg class="cmd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="7"></circle>' +
          '<path d="m21 21-4.3-4.3"></path>' +
        '</svg>' +
        '<input type="text" class="cmd-input" autocomplete="off">' +
        '<kbd class="cmd-kbd">ESC</kbd>' +
      '</div>' +
      '<div class="cmd-list" role="listbox"></div>';

    document.body.appendChild(dialog);
    input = dialog.querySelector(".cmd-input");
    listEl = dialog.querySelector(".cmd-list");

    input.addEventListener("input", function () {
      activeIdx = 0;
      renderList(input.value);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          syncSelection();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          syncSelection();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[activeIdx]) execute(filtered[activeIdx]);
      }
    });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closePalette();
    });
  }

  function renderList(query) {
    var q = (query || "").trim().toLowerCase();
    var all = buildCommands();
    filtered = all.filter(function (c) {
      if (!q) return true;
      return (c.title + " " + c.group + " " + c.hint).toLowerCase().indexOf(q) !== -1;
    });

    listEl.innerHTML = "";
    if (!filtered.length) {
      var empty = document.createElement("p");
      empty.className = "cmd-empty";
      empty.textContent = tr("cmd.empty", "No matching results.");
      listEl.appendChild(empty);
      return;
    }

    var lastGroup = null;
    filtered.forEach(function (item, idx) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        var label = document.createElement("div");
        label.className = "cmd-group";
        label.textContent = item.group;
        listEl.appendChild(label);
      }

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item" + (idx === activeIdx ? " is-selected" : "");
      btn.setAttribute("role", "option");
      btn.dataset.idx = idx;

      var titleSpan = document.createElement("span");
      titleSpan.className = "cmd-item-title";
      titleSpan.textContent = item.title;

      var hintSpan = document.createElement("span");
      hintSpan.className = "cmd-item-hint";
      hintSpan.textContent = item.hint;

      btn.appendChild(titleSpan);
      btn.appendChild(hintSpan);

      btn.addEventListener("mouseenter", function () {
        activeIdx = idx;
        syncSelection();
      });
      btn.addEventListener("click", function () {
        execute(item);
      });

      listEl.appendChild(btn);
    });
  }

  function syncSelection() {
    var nodes = listEl.querySelectorAll(".cmd-item");
    nodes.forEach(function (node) {
      var selected = Number(node.dataset.idx) === activeIdx;
      node.classList.toggle("is-selected", selected);
      if (selected) node.scrollIntoView({ block: "nearest" });
    });
  }

  function execute(item) {
    closePalette();
    item.run();
  }

  function openPalette() {
    ensureDialog();
    activeIdx = 0;
    input.value = "";
    input.placeholder = tr("cmd.placeholder", "Search projects, achievements, or actions...");
    renderList("");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    input.focus();
  }

  function closePalette() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }

  var trigger = document.getElementById("cmd-trigger");
  if (trigger) {
    var isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
    var kbdEl = trigger.querySelector("kbd");
    if (kbdEl) kbdEl.textContent = isMac ? "\u2318K" : "Ctrl K";
    trigger.addEventListener("click", openPalette);
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog && dialog.open) closePalette();
      else openPalette();
    }
  });
})();
