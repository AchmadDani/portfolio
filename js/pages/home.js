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

  function pick(val) {
    return typeof window.pickLang === "function" ? window.pickLang(val) : (val || "");
  }

  function tr(key, fallback) {
    return typeof window.t === "function" ? window.t(key) : fallback;
  }

  /* ---------- Kartu proyek ---------- */
  function renderCards(skipReveal) {
    if (!grid) return;
    grid.innerHTML = "";
    projects.forEach(function (p) {
      var href = detailUrl(p.id);
      var card = el("article", { class: skipReveal ? "card reveal is-visible" : "card reveal" });

      var thumb = el("div", { class: "card-thumb" });
      var cover = p.images[0];
      thumb.appendChild(el("img", {
        src: cover.src,
        alt: pick(cover.caption),
        loading: "lazy"
      }));
      card.appendChild(thumb);

      var body = el("div", { class: "card-body" });
      var titleRow = el("div", { class: "card-title-row" });
      titleRow.appendChild(el("h3", null, pick(p.title)));
      if (p.badge && p.badge.img) {
        var imgTip = pick(p.badge.title) || p.badge.alt || "";
        var badgeImg = el("img", {
          src: p.badge.img,
          alt: p.badge.alt || imgTip,
          loading: "lazy"
        });
        if (p.badge.url) {
          var badgeLink = el("a", {
            class: "card-badge-img",
            href: p.badge.url,
            target: "_blank",
            rel: "noopener",
            title: imgTip,
            "data-umami-event": "click-badge",
            "data-umami-event-slug": p.id,
            "data-umami-event-label": p.badge.alt || imgTip
          });
          badgeLink.appendChild(badgeImg);
          titleRow.appendChild(badgeLink);
        } else {
          var badgeSpan = el("span", { class: "card-badge-img", title: imgTip });
          badgeSpan.appendChild(badgeImg);
          titleRow.appendChild(badgeSpan);
        }
      } else if (p.badge && p.badge.text) {
        var badgeText = pick(p.badge.text);
        var badgeTip = pick(p.badge.title) || badgeText;
        if (p.badge.url) {
          titleRow.appendChild(el("a", {
            class: "card-badge",
            href: p.badge.url,
            target: "_blank",
            rel: "noopener",
            title: badgeTip
          }, badgeText + " \u2197"));
        } else {
          titleRow.appendChild(el("span", {
            class: "card-badge",
            title: badgeTip
          }, badgeText));
        }
      }
      body.appendChild(titleRow);
      body.appendChild(el("p", { class: "card-desc" }, pick(p.description)));

      if (p.tags && p.tags.length && typeof window.renderTechList === "function") {
        body.appendChild(window.renderTechList(p.tags, false));
      }

      var actions = el("div", { class: "card-actions" });
      actions.appendChild(el("a", {
        class: "card-detail-btn",
        href: href,
        "data-umami-event": "view-detail",
        "data-umami-event-type": "project",
        "data-umami-event-slug": p.id
      }, tr("card.viewDetails", "View details \u2192")));

      if (p.repo) {
        actions.appendChild(el("a", {
          href: p.repo,
          target: "_blank",
          rel: "noopener",
          class: "repo-link",
          "data-umami-event": "click-external",
          "data-umami-event-slug": p.id,
          "data-umami-event-target": "github"
        }, "GitHub \u2197"));
      }
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- Kartu achievement ---------- */
  function renderAchievements(skipReveal) {
    if (!achievementGrid) return;
    achievementGrid.innerHTML = "";
    achievements.forEach(function (a) {
      var href = detailUrl(a.id);
      var card = el("article", { class: skipReveal ? "card reveal is-visible" : "card reveal" });

      var thumb = el("div", { class: "card-thumb" });
      var cover = a.images[0];
      thumb.appendChild(el("img", {
        src: cover.src,
        alt: pick(cover.caption),
        loading: "lazy"
      }));
      card.appendChild(thumb);

      var body = el("div", { class: "card-body" });
      body.appendChild(el("h3", null, pick(a.title)));
      body.appendChild(el("p", { class: "achievement-org" }, pick(a.organizer)));
      body.appendChild(el("p", { class: "card-desc" }, pick(a.description)));

      var actions = el("div", { class: "card-actions" });
      actions.appendChild(el("a", {
        class: "card-detail-btn",
        href: href,
        "data-umami-event": "view-detail",
        "data-umami-event-type": "achievement",
        "data-umami-event-slug": a.id
      }, tr("card.viewDetails", "View details \u2192")));

      if (a.url) {
        actions.appendChild(el("a", {
          href: a.url,
          target: "_blank",
          rel: "noopener",
          class: "repo-link",
          "data-umami-event": "click-external",
          "data-umami-event-slug": a.id,
          "data-umami-event-target": a.urlLabel || "website"
        }, (a.urlLabel || "Website") + " \u2197"));
      }
      body.appendChild(actions);

      card.appendChild(body);
      achievementGrid.appendChild(card);
    });
  }

  function renderAll(skipReveal) {
    renderCards(skipReveal);
    renderAchievements(skipReveal);
    if (typeof window.initEffects === "function") window.initEffects();
  }

  document.addEventListener("langchange", function () {
    renderAll(true);
  });

  renderAll(false);
})();
