// Partikel mikro emerald yang melayang tenang di latar belakang.
(function () {
  "use strict";

  var canvas = document.getElementById("ambient-bg");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var fireflies = [];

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

    var count = Math.min(22, Math.max(10, Math.floor((width * height) / 65000)));
    fireflies = [];
    for (var i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 10,
        vy: -4 - Math.random() * 8,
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

    for (var i = 0; i < fireflies.length; i++) {
      var f = fireflies[i];
      if (!reduceMotion) {
        f.x += (f.vx + Math.sin(sec * 0.6 + f.phase) * 5) * dt;
        f.y += f.vy * dt;
        if (f.y < -12) {
          f.y = height + 12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;
      }

      var pulse = reduceMotion ? 0.6 : (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(sec * f.speed + f.phase)));
      var alpha = pulse * (light ? 0.24 : 0.36);

      ctx.fillStyle = light
        ? "rgba(5, 150, 105, " + alpha.toFixed(3) + ")"
        : "rgba(52, 211, 153, " + alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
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
