(function () {
  "use strict";

  var projects = window.PROJECTS || [];
  var achievements = window.ACHIEVEMENTS || [];
  var grid = document.getElementById("project-grid");
  var achievementGrid = document.getElementById("achievement-grid");

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function detailUrl(id) {
    return "detail.html?slug=" + encodeURIComponent(id);
  }

  /* ---------- Kartu proyek ---------- */
  function renderCards() {
    if (!grid) return;
    projects.forEach(function (p) {
      var href = detailUrl(p.id);
      var card = el("article", { class: "card reveal" });

      var thumb = el("div", { class: "card-thumb" });
      var cover = p.images[0];
      thumb.appendChild(el("img", {
        src: cover.src,
        alt: cover.caption,
        loading: "lazy"
      }));
      card.appendChild(thumb);

      var body = el("div", { class: "card-body" });
      var title = el("h3");
      title.appendChild(el("a", { class: "card-title-link", href: href }, p.title));
      body.appendChild(title);

      body.appendChild(el("p", { class: "card-desc" }, p.description));

      if (p.tags && p.tags.length && typeof window.renderTechList === "function") {
        body.appendChild(window.renderTechList(p.tags, false));
      }

      var actions = el("div", { class: "card-actions" });
      actions.appendChild(el("span", { class: "card-detail-btn", "aria-hidden": "true" }, "View details \u2192"));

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

  /* ---------- Kartu achievement ---------- */
  function renderAchievements() {
    if (!achievementGrid) return;
    achievements.forEach(function (a) {
      var href = detailUrl(a.id);
      var card = el("article", { class: "card reveal" });

      var thumb = el("div", { class: "card-thumb" });
      var cover = a.images[0];
      thumb.appendChild(el("img", {
        src: cover.src,
        alt: cover.caption,
        loading: "lazy"
      }));
      card.appendChild(thumb);

      var body = el("div", { class: "card-body" });
      var title = el("h3");
      title.appendChild(el("a", { class: "card-title-link", href: href }, a.title));
      body.appendChild(title);

      body.appendChild(el("p", { class: "achievement-org" }, a.organizer));
      body.appendChild(el("p", { class: "card-desc" }, a.description));

      var actions = el("div", { class: "card-actions" });
      actions.appendChild(el("span", { class: "card-detail-btn", "aria-hidden": "true" }, "View details \u2192"));

      if (a.url) {
        actions.appendChild(el("a", {
          href: a.url,
          target: "_blank",
          rel: "noopener",
          class: "repo-link"
        }, (a.urlLabel || "Website") + " \u2197"));
      }
      body.appendChild(actions);

      card.appendChild(body);
      achievementGrid.appendChild(card);
    });
  }

  renderCards();
  renderAchievements();
  if (typeof window.initEffects === "function") window.initEffects();
})();
