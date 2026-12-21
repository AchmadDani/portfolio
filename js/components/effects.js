// Efek visual halus: spotlight hover pada card, scroll-reveal, dan scroll-spy navbar.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initSpotlight() {
    var cards = document.querySelectorAll(".card");
    cards.forEach(function (card) {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");
      });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    items.forEach(function (el, idx) {
      el.style.setProperty("--reveal-delay", ((idx % 2) * 70) + "ms");
      observer.observe(el);
    });
  }

  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
    if (!navLinks.length) return;

    var sections = navLinks.map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return { link: link, target: document.getElementById(id) };
    }).filter(function (s) { return !!s.target; });

    if (!sections.length) return;

    function updateActive() {
      var scrollY = window.scrollY;
      var atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      var active = sections[0];

      if (atBottom) {
        active = sections[sections.length - 1];
      } else {
        var offset = scrollY + 140;
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].target.offsetTop <= offset) {
            active = sections[i];
          }
        }
      }

      sections.forEach(function (s) {
        s.link.classList.toggle("is-active", s === active);
      });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  window.initEffects = function () {
    initSpotlight();
    initReveal();
  };

  initSpotlight();
  initReveal();
  initScrollSpy();
})();
