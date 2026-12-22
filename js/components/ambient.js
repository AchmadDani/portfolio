// Partikel butiran putih halus yang melayang tenang di latar belakang, selaras dengan sampul.
(function () {
  "use strict";

  var canvas = document.getElementById("ambient-bg");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var motes = [];

  function isLight() {
    return document.documentElement.dataset.theme === "light";
  }

  function initScene() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    var count = Math.min(24, Math.max(12, Math.floor((width * height) / 62000)));
    motes = [];
    for (var i = 0; i < count; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 7,
        r: 1.0 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.1
      });
    }
  }

  var lastTime = 0;
  function drawFrame(now) {
    var dt = Math.min(0.05, (now - (lastTime || now)) / 1000);
    lastTime = now;

    var sec = now / 1000;
    var light = isLight();

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      if (!reduceMotion) {
        m.x += (m.vx + Math.sin(sec * 0.6 + m.phase) * 5) * dt;
        m.y += m.vy * dt;
        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;
      }

      var pulse = reduceMotion ? 0.6 : (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(sec * m.speed + m.phase)));
      var alpha = pulse * (light ? 0.22 : 0.34);

      ctx.fillStyle = light
        ? "rgba(100, 116, 139, " + alpha.toFixed(3) + ")"
        : "rgba(230, 237, 243, " + alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    if (!reduceMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      initScene();
      if (reduceMotion) drawFrame(performance.now());
    }, 150);
  });

  if (window.MutationObserver && reduceMotion) {
    var obs = new MutationObserver(function () {
      drawFrame(performance.now());
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  initScene();
  drawFrame(performance.now());
})();
