// Cover sampul animasi pixel-art di atas profil:
// lanskap pegunungan halftone-dot dengan karakter snowboarder pixel yang berselancar
// dari kiri ke kanan secara looping, melompat di puncak bukit, dan memercikkan salju pixel.
// Klik / tap pada sampul untuk memicu lompatan manual.
(function () {
  "use strict";

  var canvas = document.getElementById("profile-cover");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PALETTE = {
    dark: {
      bgTop: "#0e1218",
      bgBottom: "#141a22",
      star: "rgba(230, 237, 243, ",
      sparkle: "rgba(230, 237, 243, ",
      farDot: "rgba(139, 148, 158, 0.22)",
      midDot: "rgba(165, 177, 190, 0.34)",
      treeDot: "rgba(139, 148, 158, 0.30)",
      fgTopDot: "rgba(226, 232, 240, 0.52)",
      fgBodyDot: "rgba(148, 163, 184, 0.22)",
      spray: "#e6edf3",
      sprayAccent: "#94a3b8"
    },
    light: {
      bgTop: "#f4f7fb",
      bgBottom: "#e8eef6",
      star: "rgba(71, 85, 105, ",
      sparkle: "rgba(100, 116, 139, ",
      farDot: "rgba(100, 116, 139, 0.20)",
      midDot: "rgba(71, 85, 105, 0.28)",
      treeDot: "rgba(51, 65, 85, 0.28)",
      fgTopDot: "rgba(30, 41, 59, 0.44)",
      fgBodyDot: "rgba(100, 116, 139, 0.20)",
      spray: "#ffffff",
      sprayAccent: "#64748b"
    }
  };

  // Sprite karakter pixel-art original (16x13) dengan palet lembut (steel-blue, terracotta, slate).
  var SPRITE_COLORS = {
    "H": "#64748b", // kupluk utama
    "h": "#94a3b8", // highlight kupluk & pom-pom
    "d": "#334155", // lipatan kupluk
    "G": "#d99b4e", // visor amber lembut
    "g": "#fef3c7", // kilau visor
    "K": "#1e293b", // frame visor & bayangan
    "B": "#5b7c99", // jaket steel-blue lembut
    "b": "#3b5369", // bayangan jaket
    "S": "#c96a5b", // syal terracotta lembut
    "s": "#e08a7b", // ujung syal
    "P": "#7b82b2", // papan snowboard slate-indigo
    "p": "#cbd5e1"  // aksen tepi papan silver
  };

  // Frame 1 (syal berkibar naik)
  var SPRITE_A = [
    "......hh........",
    ".....hHHh.......",
    "....hHHHHh......",
    "....dddddd......",
    "...KGGgGGgK.....",
    "...KGGGGGGK.....",
    "ssS.KBBBBK......",
    "..SSBBBBBBb.....",
    "....BBBBBBb.....",
    "....bBBBBb......",
    ".....b..b.......",
    "..ppPPPPPPPPpp..",
    "...PPPPPPPPPP..."
  ];

  // Frame 2 (syal berkibar turun)
  var SPRITE_B = [
    "......hh........",
    ".....hHHh.......",
    "....hHHHHh......",
    "....dddddd......",
    "...KGGgGGgK.....",
    "...KGGGGGGK.....",
    "...SKBBBBK......",
    "ssSSBBBBBBb.....",
    "....BBBBBBb.....",
    "....bBBBBb......",
    ".....b..b.......",
    "..ppPPPPPPPPpp..",
    "...PPPPPPPPPP..."
  ];

  var width = 0;
  var height = 0;
  var dpr = 1;
  var stars = [];
  var flakes = [];
  var sprays = [];
  var trees = [];

  var GRAVITY = 520;
  var scroll = 0;
  var rider = {
    x: -44,
    speed: 92,
    airY: 0,
    airVy: 0,
    airTime: 0,
    airDuration: 0.9,
    flipAngle: 0,
    autoJumped: false,
    wasAir: false
  };

  var lastTime = 0;

  function isLight() {
    return document.documentElement.dataset.theme === "light";
  }

  function themePalette() {
    return isLight() ? PALETTE.light : PALETTE.dark;
  }

  // Fungsi ketinggian lereng depan (foreground slope)
  function fgSlopeY(x, sc) {
    var wx = x + sc;
    return height * 0.78
      + Math.sin(wx * 0.011) * (height * 0.095)
      + Math.cos(wx * 0.021 + 1.1) * (height * 0.04);
  }

  // Kemiringan (sudut tangen) lereng depan
  function fgSlopeAngle(x, sc) {
    var y1 = fgSlopeY(x - 4, sc);
    var y2 = fgSlopeY(x + 4, sc);
    return Math.atan2(y2 - y1, 8);
  }

  // Ketinggian pegunungan belakang (far peaks)
  function farMountainY(x, sc) {
    var wx = x + sc * 0.14;
    var tri = Math.abs(((wx * 0.0065) % 2) - 1);
    return height * 0.47
      + tri * (height * 0.19)
      + Math.sin(wx * 0.014) * (height * 0.06);
  }

  // Ketinggian bukit tengah (mid ridge)
  function midMountainY(x, sc) {
    var wx = x + sc * 0.36;
    return height * 0.64
      + Math.sin(wx * 0.009 + 2.2) * (height * 0.11)
      + Math.cos(wx * 0.018) * (height * 0.045);
  }

  function initCover() {
    var rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(260, Math.floor(rect.width));
    height = width < 480 ? 152 : 196;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    // Bintang langit pixel
    stars = [];
    var starCount = Math.floor(width / 22);
    for (var i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: 8 + Math.random() * (height * 0.48),
        size: Math.random() > 0.78 ? 2 : 1.2,
        phase: Math.random() * Math.PI * 2,
        speed: 1.1 + Math.random() * 1.6
      });
    }

    // Salju melayang pelan
    flakes = [];
    var flakeCount = Math.floor(width / 36);
    for (var f = 0; f < flakeCount; f++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: -14 - Math.random() * 16,
        vy: 14 + Math.random() * 18,
        size: Math.random() > 0.6 ? 2 : 1.3
      });
    }

    // Siluet pohon pinus pixel di lapisan tengah
    trees = [];
    for (var tx = 20; tx < width + 220; tx += 48 + Math.floor(Math.random() * 52)) {
      trees.push({
        worldX: tx,
        h: 22 + Math.floor(Math.random() * 18)
      });
    }

    if (reduceMotion) {
      rider.x = width * 0.42;
      rider.airY = 0;
      draw(0);
    }
  }

  function spawnSpray(x, y, count) {
    if (reduceMotion) return;
    for (var i = 0; i < count; i++) {
      if (sprays.length > 48) sprays.shift();
      sprays.push({
        x: x - 8 + (Math.random() - 0.5) * 8,
        y: y - 2 + (Math.random() - 0.5) * 4,
        vx: -38 - Math.random() * 58,
        vy: -16 - Math.random() * 44,
        size: Math.random() > 0.45 ? 3 : 2,
        accent: Math.random() > 0.78,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.75
      });
    }
  }

  function triggerJump(strength) {
    if (rider.airY < 0 || reduceMotion) return;
    var v = strength || (width < 480 ? 215 : 248);
    rider.airVy = -v;
    rider.airTime = 0;
    rider.airDuration = (2 * v) / GRAVITY;
    rider.flipAngle = 0;
    spawnSpray(rider.x, fgSlopeY(rider.x, scroll), 8);
  }

  // Gambar pegunungan dengan pola halftone titik (dot-matrix)
  function drawDottedLayer(fnY, step, dotSize, topColor, bodyColor, maxDepth) {
    for (var x = 0; x < width; x += step) {
      var topY = Math.floor(fnY(x, scroll) / step) * step;
      var limitY = Math.min(height, topY + maxDepth);
      for (var y = topY; y < limitY; y += step) {
        var dy = y - topY;
        // Pola dithering lembut semakin ke bawah
        if (dy > step * 3 && ((x / step + y / step) % 2 !== 0)) continue;
        ctx.fillStyle = dy <= step ? topColor : bodyColor;
        ctx.fillRect(x, y, dotSize, dotSize);
      }
    }
  }

  // Gambar siluet pohon pinus pixel bertingkat di bukit tengah
  function drawPixelTrees(pal) {
    var span = width + 220;
    var step = 4;
    ctx.fillStyle = pal.treeDot;
    for (var i = 0; i < trees.length; i++) {
      var t = trees[i];
      var sx = ((t.worldX - scroll * 0.36) % span + span) % span - 60;
      if (sx < -24 || sx > width + 24) continue;
      var baseY = Math.floor(midMountainY(sx, scroll) / step) * step;
      var rows = Math.floor(t.h / step);
      for (var r = 0; r < rows; r++) {
        var halfW = Math.floor((r / rows) * 3) + (r % 2);
        var py = baseY - (rows - r) * step;
        for (var dx = -halfW; dx <= halfW; dx++) {
          ctx.fillRect(Math.floor(sx / step) * step + dx * step, py, 2, 2);
        }
      }
    }
  }

  // Bintang kilau silang (cross sparkle) di langit kanan atas
  function drawCrossSparkle(cx, cy, sec, pal) {
    var pulse = reduceMotion ? 0.75 : (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(sec * 2.2)));
    var arm = 10;
    var step = 3;
    ctx.fillStyle = pal.sparkle + (pulse * 0.55).toFixed(3) + ")";
    ctx.fillRect(cx - 1, cy - 1, 2, 2);
    for (var d = step; d <= arm; d += step) {
      var a = (1 - d / (arm + step)) * pulse * 0.5;
      ctx.fillStyle = pal.sparkle + a.toFixed(3) + ")";
      ctx.fillRect(cx - 1, cy - d - 1, 2, 2);
      ctx.fillRect(cx - 1, cy + d - 1, 2, 2);
      ctx.fillRect(cx - d - 1, cy - 1, 2, 2);
      ctx.fillRect(cx + d - 1, cy - 1, 2, 2);
    }
  }

  function drawRider(sec) {
    var px = width < 480 ? 2.6 : 3.3;
    var sprite = (Math.floor(sec * 6) % 2 === 0) ? SPRITE_A : SPRITE_B;
    var rows = sprite.length;
    var cols = sprite[0].length;
    var sw = cols * px;
    var sh = rows * px;

    var groundY = fgSlopeY(rider.x, scroll);
    var drawY = groundY + rider.airY;
    var slopeAngle = fgSlopeAngle(rider.x, scroll);
    var tilt = rider.airY < -1 ? rider.flipAngle : slopeAngle;

    ctx.save();
    ctx.translate(rider.x, drawY - sh * 0.5 + 2);
    ctx.rotate(tilt);

    for (var r = 0; r < rows; r++) {
      var rowStr = sprite[r];
      for (var c = 0; c < cols; c++) {
        var ch = rowStr[c];
        if (ch === ".") continue;
        ctx.fillStyle = SPRITE_COLORS[ch];
        ctx.fillRect(
          Math.round(-sw / 2 + c * px),
          Math.round(-sh / 2 + r * px),
          Math.ceil(px),
          Math.ceil(px)
        );
      }
    }

    ctx.restore();
  }

  function step(now) {
    var dt = Math.min(0.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    var sec = now / 1000;

    // Gerakkan lanskap & karakter dari kiri ke kanan secara looping
    scroll += dt * 44;
    rider.x += dt * rider.speed;

    if (rider.x > width + 44) {
      rider.x = -44;
      rider.airY = 0;
      rider.airVy = 0;
      rider.airTime = 0;
      rider.flipAngle = 0;
      rider.autoJumped = false;
      rider.wasAir = false;
    }

    // Lompatan otomatis + backflip 360° di tengah lintasan
    if (!rider.autoJumped && rider.x > width * 0.42 && rider.airY === 0) {
      rider.autoJumped = true;
      triggerJump();
    }

    // Fisika lompatan (gravitasi + rotasi backflip mulus)
    if (rider.airY < 0 || rider.airVy < 0) {
      rider.airTime += dt;
      rider.airVy += GRAVITY * dt;
      rider.airY += rider.airVy * dt;
      rider.wasAir = true;

      var p = Math.min(1, rider.airTime / Math.max(0.1, rider.airDuration));
      // Smoothstep easing agar putaran backflip (-360°) terasa lincah dan mulus saat mendarat
      var eased = p * p * (3 - 2 * p);
      rider.flipAngle = -Math.PI * 2 * eased;

      if (rider.airY >= 0) {
        rider.airY = 0;
        rider.airVy = 0;
        rider.airTime = 0;
        rider.flipAngle = 0;
        // Percikan salju ekstra saat mendarat
        spawnSpray(rider.x, fgSlopeY(rider.x, scroll), 11);
        rider.wasAir = false;
      }
    } else if (rider.x > 0 && rider.x < width && Math.random() < 0.42) {
      // Jejak percikan salju saat berselancar di lereng
      spawnSpray(rider.x, fgSlopeY(rider.x, scroll), 1);
    }

    // Update partikel salju belakang papan
    for (var s = sprays.length - 1; s >= 0; s--) {
      var sp = sprays[s];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 120 * dt;
      sp.life -= dt;
      if (sp.life <= 0) sprays.splice(s, 1);
    }

    // Update salju langit
    for (var f = 0; f < flakes.length; f++) {
      var fl = flakes[f];
      fl.x += fl.vx * dt;
      fl.y += fl.vy * dt;
      if (fl.y > height + 4) {
        fl.y = -4;
        fl.x = Math.random() * width;
      }
      if (fl.x < -4) fl.x = width + 4;
    }

    draw(sec);
    requestAnimationFrame(step);
  }

  function draw(sec) {
    var pal = themePalette();
    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Gradien langit
    var bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, pal.bgTop);
    bgGrad.addColorStop(1, pal.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Bintang kecil berkelip
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var a = reduceMotion ? 0.35 : (0.16 + 0.38 * (0.5 + 0.5 * Math.sin(sec * st.speed + st.phase)));
      ctx.fillStyle = pal.star + a.toFixed(3) + ")";
      ctx.fillRect(Math.round(st.x), Math.round(st.y), st.size, st.size);
    }

    // 3. Bintang kilau silang (cross sparkle)
    drawCrossSparkle(Math.round(width * 0.87), Math.round(height * 0.25), sec, pal);

    // 4. Lapisan pegunungan halftone-dot & pohon pinus
    drawDottedLayer(farMountainY, 5, 1.7, pal.farDot, pal.farDot, height * 0.48);
    drawPixelTrees(pal);
    drawDottedLayer(midMountainY, 5, 1.8, pal.midDot, pal.farDot, height * 0.42);
    drawDottedLayer(fgSlopeY, 4, 1.9, pal.fgTopDot, pal.fgBodyDot, height * 0.40);

    // 5. Partikel salju jatuh halus
    ctx.fillStyle = pal.star + "0.35)";
    for (var f = 0; f < flakes.length; f++) {
      var fl = flakes[f];
      ctx.fillRect(Math.round(fl.x), Math.round(fl.y), fl.size, fl.size);
    }

    // 6. Percikan salju pixel di belakang papan snowboard
    for (var s = 0; s < sprays.length; s++) {
      var sp = sprays[s];
      ctx.globalAlpha = Math.max(0, Math.min(1, sp.life / sp.maxLife));
      ctx.fillStyle = sp.accent ? pal.sprayAccent : pal.spray;
      ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size);
    }
    ctx.globalAlpha = 1;

    // 7. Karakter snowboarder pixel
    drawRider(sec);

    ctx.restore();
  }

  // Klik / tap pada sampul untuk melompat & backflip kapan saja
  canvas.addEventListener("pointerdown", function () {
    triggerJump();
  });

  if (window.MutationObserver && reduceMotion) {
    var obs = new MutationObserver(function () {
      draw(0);
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initCover, 120);
  });

  initCover();
  if (!reduceMotion) {
    lastTime = performance.now();
    requestAnimationFrame(step);
  }
})();
