(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var achievements = window.ACHIEVEMENTS || [];

  function pick(val) {
    return typeof window.pickLang === "function" ? window.pickLang(val) : (val || "");
  }

  function tr(key, fallback) {
    return typeof window.t === "function" ? window.t(key) : fallback;
  }

  /* ---------- Cari item berdasarkan slug ---------- */
  var params = new URLSearchParams(window.location.search);
  var slug = params.get("slug");

  var found = null;
  var kind = null;

  for (var i = 0; i < projects.length; i++) {
    if (projects[i].id === slug) {
      found = projects[i];
      kind = "project";
      break;
    }
  }
  if (!found) {
    for (var j = 0; j < achievements.length; j++) {
      if (achievements[j].id === slug) {
        found = achievements[j];
        kind = "achievement";
        break;
      }
    }
  }

  var articleEl = document.getElementById("detail-content");
  var notFoundEl = document.getElementById("detail-not-found");

  if (!found) {
    notFoundEl.hidden = false;
    return;
  }

  articleEl.hidden = false;

  var backLink = document.getElementById("back-link");
  backLink.href = kind === "achievement" ? "index.html#achievements" : "index.html#projects";

  var badgeEl = document.getElementById("detail-badge");
  var titleEl = document.getElementById("detail-title");
  var orgEl = document.getElementById("detail-organizer");
  var descEl = document.getElementById("detail-desc");
  var highlightEl = document.getElementById("detail-highlight");
  var linksEl = document.getElementById("detail-links");

  if (found.tags && found.tags.length && typeof window.renderTechList === "function") {
    var techWrap = document.getElementById("detail-tech-wrap");
    var techEl = document.getElementById("detail-tech");
    techEl.appendChild(window.renderTechList(found.tags, true));
    techWrap.hidden = false;
  }

  /* ---------- Galeri foto (navigasi tombol & daftar thumbnail) ---------- */
  var images = found.images || [];
  var imgEl = document.getElementById("slider-img");
  var capEl = document.getElementById("slider-caption");
  var countEl = document.getElementById("slider-count");
  var prevBtn = document.getElementById("slider-prev");
  var nextBtn = document.getElementById("slider-next");
  var thumbsEl = document.getElementById("slider-thumbs");

  var currentIndex = 0;
  var thumbBtns = [];

  function renderSlide(idx) {
    if (!images.length) return;
    currentIndex = (idx + images.length) % images.length;
    var slide = images[currentIndex];
    var capText = pick(slide.caption);
    imgEl.src = slide.src;
    imgEl.alt = capText || pick(found.title);
    capEl.textContent = capText;
    if (slide.sourceUrl) {
      capEl.appendChild(document.createTextNode(" \u00b7 "));
      var srcLink = document.createElement("a");
      srcLink.href = slide.sourceUrl;
      srcLink.target = "_blank";
      srcLink.rel = "noopener";
      srcLink.textContent = (slide.sourceLabel || "Source") + " \u2197";
      srcLink.setAttribute("data-umami-event", "click-source");
      srcLink.setAttribute("data-umami-event-slug", found.id);
      capEl.appendChild(srcLink);
    }
    countEl.textContent = (currentIndex + 1) + " / " + images.length;

    thumbBtns.forEach(function (btn, bi) {
      var active = bi === currentIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function renderTexts() {
    var titleText = pick(found.title);
    document.title = titleText + " | Achmad Dani Saputra";
    badgeEl.textContent = kind === "achievement"
      ? tr("detail.badgeAchievement", "Achievement")
      : tr("detail.badgeProject", "Project");
    titleEl.textContent = titleText;

    var orgText = pick(found.organizer);
    if (orgText) {
      orgEl.textContent = orgText;
      orgEl.hidden = false;
    }

    descEl.textContent = pick(found.description);

    var hiText = pick(found.highlight);
    if (hiText) {
      highlightEl.textContent = hiText;
      highlightEl.hidden = false;
    }

    linksEl.innerHTML = "";
    var actionLinks = [];

    if (found.repo) {
      actionLinks.push({
        label: tr("detail.repo", "View GitHub Repository \u2197"),
        url: found.repo
      });
    } else if (found.url) {
      actionLinks.push({
        label: (found.urlLabel || tr("detail.websiteFallback", "Visit Website")) + " \u2197",
        url: found.url
      });
    }

    if (Array.isArray(found.links)) {
      found.links.forEach(function (lnk) {
        if (!lnk || !lnk.url) return;
        actionLinks.push({
          label: pick(lnk.label) + " \u2197",
          url: lnk.url
        });
      });
    }

    if (actionLinks.length) {
      actionLinks.forEach(function (item) {
        var a = document.createElement("a");
        a.className = "contact-btn";
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = item.label;
        a.setAttribute("data-umami-event", "click-detail-link");
        a.setAttribute("data-umami-event-slug", found.id);
        a.setAttribute("data-umami-event-label", item.label.replace(/\s*\u2197$/, ""));
        linksEl.appendChild(a);
      });
      linksEl.hidden = false;
    }

    renderSlide(currentIndex);
  }

  if (images.length < 2) {
    prevBtn.hidden = true;
    nextBtn.hidden = true;
    thumbsEl.hidden = true;
  } else {
    images.forEach(function (img, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slider-thumb";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", "Image " + (idx + 1));
      var thumbImg = document.createElement("img");
      thumbImg.src = img.src;
      thumbImg.alt = "";
      thumbImg.loading = "lazy";
      btn.appendChild(thumbImg);
      btn.addEventListener("click", function () { renderSlide(idx); });
      thumbsEl.appendChild(btn);
      thumbBtns.push(btn);
    });
  }

  prevBtn.addEventListener("click", function () { renderSlide(currentIndex - 1); });
  nextBtn.addEventListener("click", function () { renderSlide(currentIndex + 1); });

  document.addEventListener("keydown", function (e) {
    if (images.length < 2) return;
    if (e.key === "ArrowLeft") renderSlide(currentIndex - 1);
    if (e.key === "ArrowRight") renderSlide(currentIndex + 1);
  });

  document.addEventListener("langchange", renderTexts);

  renderTexts();
})();
