/**
 * LA CORTE DE LAS SOMBRAS — APARICIÓN AL DESPLAZAR Y ANCLAS INTERNAS
 * ===================================================================
 * Usa IntersectionObserver (no escucha la rueda ni bloquea el scroll).
 * Si el navegador no lo soporta o hay movimiento reducido, todo se
 * muestra de inmediato.
 */
(function (CS) {
  var observer = null;

  CS.mountReveal = function (root) {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    var els = root.querySelectorAll(".reveal");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    function revealVisible() {
      var vh = window.innerHeight || 900;
      els.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) {
          el.classList.add("is-visible");
          if (observer) observer.unobserve(el);
        }
      });
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.04 }
    );
    els.forEach(function (el) { observer.observe(el); });
    window.addEventListener("scroll", revealVisible, { passive: true });
    requestAnimationFrame(revealVisible);
  };

  /** Botones con data-scroll-to="id" desplazan suavemente (sin tocar el hash del router). */
  CS.bindScrollTo = function (root) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.querySelectorAll("[data-scroll-to]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    });
  };
})(window.CS = window.CS || {});
