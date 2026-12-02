/**
 * LA CORTE DE LAS SOMBRAS — MOTOR DE PARTÍCULAS MULTICAPA
 * =========================================================
 * Tres planos de profundidad (lejano lento, medio orgánico, cercano suave),
 * con variación de brillo, tamaño y deriva; optimizado para móvil.
 */
(function (CS) {
  var raf = null;
  var state = null;

  document.addEventListener("visibilitychange", function () {
    if (!state) return;
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    } else if (!raf) {
      raf = requestAnimationFrame(state.frame);
    }
  });

  CS.stopParticles = function () {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (state) {
      window.removeEventListener("resize", state.resize);
      state = null;
    }
    var c = document.getElementById("particles-canvas");
    if (c) {
      var x = c.getContext("2d");
      if (x) x.clearRect(0, 0, c.width, c.height);
    }
  };

  CS.startParticles = function (canvas, config) {
    CS.stopParticles();
    if (!canvas || !config) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = 0, h = 0;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    var type = config.tipo;
    var colors = config.colores;
    var mobile = window.innerWidth <= 768;
    var count = mobile ? Math.min(8, Math.max(5, Math.round(config.cantidad * 0.25))) : config.cantidad;
    var lastFrame = 0;

    function pick() { return colors[Math.floor(Math.random() * colors.length)]; }

    function spawn(initial) {
      // Profundidad: 0 = lejano, 1 = medio, 2 = cercano
      var depth = Math.random() < 0.45 ? 0 : (Math.random() < 0.72 ? 1 : 2);
      var depthScale = depth === 0 ? 0.55 : (depth === 1 ? 1.0 : 1.55);
      var p = {
        depth: depth,
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 20,
        color: pick(),
        ph: Math.random() * Math.PI * 2,
        phSpeed: 0.012 + Math.random() * 0.022,
        a: (depth === 0 ? 0.18 : (depth === 1 ? 0.36 : 0.48)) + Math.random() * 0.28,
      };
      if (type === "burbujas-abismo") {
        p.r = (1.2 + Math.random() * 3.2) * depthScale;
        p.vy = -(0.22 + Math.random() * 0.55) * depthScale;
        p.vx = (Math.random() - 0.5) * 0.18;
        p.wob = 0.28 * depthScale;
      } else if (type === "hojas-lunares") {
        p.leaf = Math.random() < 0.5;
        if (p.leaf) {
          p.r = (2.4 + Math.random() * 3.2) * depthScale;
          p.vx = (0.25 + Math.random() * 0.5) * depthScale;
          p.vy = (0.08 + Math.random() * 0.28) * depthScale;
          p.rot = Math.random() * Math.PI * 2;
          p.vr = (Math.random() - 0.5) * 0.035;
          if (!initial) { p.x = -20; p.y = Math.random() * h * 0.85; }
        } else {
          p.r = (0.9 + Math.random() * 1.4) * depthScale;
          p.vx = (Math.random() - 0.5) * 0.22;
          p.vy = (Math.random() - 0.5) * 0.18;
          if (!initial) p.y = Math.random() * h;
        }
        p.wob = 0.12;
      } else if (type === "humo-dorado") {
        p.r = (0.8 + Math.random() * 1.7) * depthScale;
        p.vy = -(0.12 + Math.random() * 0.38) * depthScale;
        p.vx = (Math.random() - 0.5) * 0.18;
        p.star = depth >= 1 && Math.random() < 0.26;
        p.wob = 0.14;
      } else if (type === "espinas-luz") {
        // Esporas y motas de polvo iluminadas del bosque nocturno
        p.r = (0.85 + Math.random() * 1.6) * depthScale;
        p.vy = -(0.06 + Math.random() * 0.24) * depthScale;
        p.vx = (Math.random() - 0.5) * 0.24 * depthScale;
        p.wob = 0.18 * depthScale;
      } else {
        p.r = (0.75 + Math.random() * 1.5) * depthScale;
        p.vy = -(0.05 + Math.random() * 0.2) * depthScale;
        p.vx = (Math.random() - 0.5) * 0.15;
        p.wob = 0.1;
      }
      return p;
    }

    var ps = [];
    for (var i = 0; i < count; i++) ps.push(spawn(true));

    function drawGlow(p, flick) {
      if (!mobile && p.depth >= 1) {
        ctx.globalAlpha = p.a * (p.depth === 2 ? 0.18 : 0.24) * flick;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (p.depth === 2 ? 3.8 : 2.8), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = p.a * flick;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    function frame(now) {
      if (mobile && now && now - lastFrame < 34) {
        raf = requestAnimationFrame(frame);
        return;
      }
      lastFrame = now || 0;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.ph += p.phSpeed;
        p.x += p.vx + Math.sin(p.ph) * p.wob;
        p.y += p.vy;

        if (p.leaf && (p.x > w + 30 || p.y > h + 30)) { ps[i] = spawn(false); continue; }
        if (p.y < -30) { ps[i] = spawn(false); continue; }
        if (p.y > h + 30) p.y = -20;
        if (p.x < -30) p.x = w + 20;
        if (p.x > w + 30) p.x = -20;

        var flick = 0.55 + 0.45 * Math.sin(p.ph * 1.5);

        if (type === "burbujas-abismo") {
          ctx.globalAlpha = p.a;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.depth === 0 ? 0.7 : 1.1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.stroke();
          if (p.depth >= 1) {
            ctx.globalAlpha = p.a * 0.75;
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, Math.max(0.6, p.r * 0.2), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (p.leaf) {
          p.rot += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.star) {
          var s = p.r * 2.8 * flick;
          ctx.globalAlpha = p.a * flick;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - s, p.y); ctx.lineTo(p.x + s, p.y);
          ctx.moveTo(p.x, p.y - s); ctx.lineTo(p.x, p.y + s);
          ctx.stroke();
        } else {
          drawGlow(p, flick);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    state = { frame: frame, resize: resize };
    raf = requestAnimationFrame(frame);
  };
})(window.CS = window.CS || {});
