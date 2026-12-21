(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var achievements = window.ACHIEVEMENTS || [];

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
  document.title = found.title + " | Achmad Dani Saputra";

  var backLink = document.getElementById("back-link");
  backLink.href = kind === "achievement" ? "index.html#achievements" : "index.html#projects";

  document.getElementById("detail-badge").textContent = kind === "achievement" ? "Achievement" : "Project";
  document.getElementById("detail-title").textContent = found.title;

  var orgEl = document.getElementById("detail-organizer");
  if (found.organizer) {
    orgEl.textContent = found.organizer;
    orgEl.hidden = false;
  }

  document.getElementById("detail-desc").textContent = found.description;

  var highlightEl = document.getElementById("detail-highlight");
  if (found.highlight) {
    highlightEl.textContent = found.highlight;
    highlightEl.hidden = false;
  }

  if (found.tags && found.tags.length && typeof window.renderTechList === "function") {
    var techWrap = document.getElementById("detail-tech-wrap");
    var techEl = document.getElementById("detail-tech");
    techEl.appendChild(window.renderTechList(found.tags, true));
    techWrap.hidden = false;
  }

  var linksEl = document.getElementById("detail-links");
  var linkHref = found.repo || found.url;
  var linkText = found.repo ? "View GitHub Repository \u2197" : ((found.urlLabel || "Visit Website") + " \u2197");

  if (linkHref) {
    var a = document.createElement("a");
    a.className = "contact-btn";
    a.href = linkHref;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = linkText;
    linksEl.appendChild(a);
    linksEl.hidden = false;
  }

  /* ---------- Slider galeri ---------- */
  var images = found.images || [];
  var imgEl = document.getElementById("slider-img");
  var capEl = document.getElementById("slider-caption");
  var countEl = document.getElementById("slider-count");
  var prevBtn = document.getElementById("slider-prev");
  var nextBtn = document.getElementById("slider-next");
  var thumbsEl = document.getElementById("slider-thumbs");
  var stageEl = document.querySelector(".slider-stage");

  var currentIndex = 0;
  var thumbBtns = [];

  function renderSlide(idx) {
    if (!images.length) return;
    currentIndex = (idx + images.length) % images.length;
    var slide = images[currentIndex];
    imgEl.src = slide.src;
    imgEl.alt = slide.caption || found.title;
    capEl.textContent = slide.caption || "";
    countEl.textContent = (currentIndex + 1) + " / " + images.length;

    thumbBtns.forEach(function (btn, bi) {
      var active = bi === currentIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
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
      btn.setAttribute("aria-label", "Gambar " + (idx + 1) + ": " + (img.caption || found.title));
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

  // Dukungan geser (swipe) untuk layar sentuh.
  var touchStartX = 0;
  stageEl.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  stageEl.addEventListener("touchend", function (e) {
    if (images.length < 2) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  renderSlide(0);
})();
