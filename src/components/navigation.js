/**
 * LA CORTE DE LAS SOMBRAS — NAVEGACIÓN
 * =====================================
 *  - Portales del vestíbulo (navegación temporal, sin sellos).
 *  - Barra flotante persistente entre reinos (#realm-dock).
 * El sistema futuro de sellos vive aparte en seal-navigation.js.
 */
(function (CS) {
  var coachTimer = null;

  CS.renderPortalsGridHTML = function () {
    var cards = CS.UNIVERSES.map(function (u, i) {
      return (
        '<button type="button" class="portal-card reveal" style="transition-delay:' + i * 90 + 'ms" data-universe="' + u.id + '" data-nav-universe="' + u.id + '" aria-label="Entrar a ' + u.titulo + '">' +
          '<span class="portal-art" aria-hidden="true">' + CS.getUniverseHeroArtSVG(u.id) + "</span>" +
          '<span class="portal-body">' +
            '<span class="portal-top">' +
              '<span class="portal-roman">Reino ' + u.orden + "</span>" +
              '<span class="portal-emblem portal-emblem--seal">' + CS.getSealHTML(u) + "</span>" +
            "</span>" +
            '<span class="portal-name">' + u.titulo + "</span>" +
            '<span class="portal-desc">' + u.descripcion + "</span>" +
            '<span class="portal-ambience">' + u.ambientacion + "</span>" +
          "</span>" +
          '<span class="portal-cta"><span>Entrar al reino</span><span class="portal-cta-arrow" aria-hidden="true">→</span></span>' +
        "</button>"
      );
    }).join("");
    return '<div class="portals-grid">' + cards + "</div>";
  };

  CS.bindNavigationEvents = function (container, onNavigate) {
    container.querySelectorAll("[data-nav-home]").forEach(function (btn) {
      btn.addEventListener("click", function () { onNavigate("portada"); });
    });
    container.querySelectorAll("[data-nav-universe]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-nav-universe");
        if (id) onNavigate(id);
      });
    });
  };

  /* ── Barra flotante persistente ── */
  CS.renderRealmDock = function () {
    var dock = document.getElementById("realm-dock");
    if (!dock) return;
    var guide = CS.isGuideActive();

    var realms = CS.UNIVERSES.map(function (u) {
      return (
        '<button type="button" class="dock-btn dock-btn--seal" data-dock-target="' + u.id + '" data-realm-btn="' + u.id + '" aria-label="Ir a ' + u.titulo + '" title="' + u.titulo + '">' +
          '<span class="dock-btn__icon dock-btn__icon--seal">' + CS.getSealHTML(u) + "</span>" +
          '<span class="dock-btn__label">' + u.nombreCorto + "</span>" +
        "</button>"
      );
    }).join("");

    dock.innerHTML =
      '<div class="dock-inner">' +
        '<button type="button" class="dock-btn dock-btn--home" data-dock-target="portada" aria-label="Volver al vestíbulo" title="Vestíbulo">' +
          '<span class="dock-btn__icon">' + CS.getPalaceCrestSVG() + "</span>" +
          '<span class="dock-btn__label">Vestíbulo</span>' +
        "</button>" +
        '<span class="dock-sep" aria-hidden="true"></span>' +
        realms +
        (guide
          ? '<span class="dock-sep" aria-hidden="true"></span>' +
            '<button type="button" class="dock-btn dock-btn--guide" data-guide-toggle aria-pressed="true" title="Mostrar u ocultar la guía">' +
              '<span class="dock-btn__icon">' + CS.getEyeSVG() + "</span>" +
              '<span class="dock-btn__label">Guía</span>' +
            "</button>"
          : "") +
      "</div>" +
      (guide
        ? '<div class="dock-coach" role="note"><span class="dock-coach__mark" aria-hidden="true">✦</span><p>' + CS.PRESENTATION.coachDock + '</p><button type="button" class="dock-coach__close" data-coach-close aria-label="Cerrar indicación">✕</button></div>'
        : "");

    dock.querySelectorAll("[data-dock-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        hideCoach();
        if (typeof CS.navigate === "function") CS.navigate(btn.getAttribute("data-dock-target"));
      });
    });

    var toggle = dock.querySelector("[data-guide-toggle]");
    if (toggle) {
      var syncToggle = function () {
        var visible = !document.body.classList.contains("guide-hidden");
        toggle.setAttribute("aria-pressed", visible ? "true" : "false");
        toggle.classList.toggle("is-off", !visible);
      };
      syncToggle();
      toggle.addEventListener("click", function () {
        CS.toggleGuide();
        syncToggle();
      });
    }

    var close = dock.querySelector("[data-coach-close]");
    if (close) close.addEventListener("click", hideCoach);
  };

  function hideCoach() {
    document.body.classList.remove("coach-visible");
    if (coachTimer) clearTimeout(coachTimer);
    coachTimer = null;
  }

  function maybeShowCoach() {
    if (!CS.isGuideActive()) return;
    var seen = false;
    try { seen = sessionStorage.getItem("corte_coach_visto") === "1"; } catch (e) {}
    if (seen) return;
    try { sessionStorage.setItem("corte_coach_visto", "1"); } catch (e) {}
    setTimeout(function () {
      document.body.classList.add("coach-visible");
      coachTimer = setTimeout(hideCoach, 9000);
    }, 1400);
  }

  CS.updateDock = function (route) {
    var dock = document.getElementById("realm-dock");
    if (!dock) return;
    dock.querySelectorAll("[data-dock-target]").forEach(function (btn) {
      var active = btn.getAttribute("data-dock-target") === route;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    if (route !== "portada") {
      document.body.classList.add("dock-visible");
      maybeShowCoach();
    } else {
      document.body.classList.remove("dock-visible");
      hideCoach();
    }
  };
})(window.CS = window.CS || {});
