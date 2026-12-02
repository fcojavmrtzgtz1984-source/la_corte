/**
 * LA CORTE DE LAS SOMBRAS — ORQUESTADOR PRINCIPAL
 * =================================================
 * Enrutamiento por hash (#malefica, #ursula, #scar, #jafar), compatible
 * con doble clic (file://), GitHub Pages y cualquier servidor estático.
 *
 * Capas de la página (de atrás hacia adelante):
 *   #ambient          escena fija del reino (tamaño de la ventana)
 *   #particles-canvas partículas (tamaño de la ventana)
 *   #app              contenido; el documento hace el scroll de forma nativa
 *   #realm-dock       barra flotante entre reinos
 *   #portal-transition velo de transición (solo visible al cambiar de reino)
 */
(function (CS) {
  var cleanup = null;
  var current = null;

  function isRealm(id) {
    return CS.UNIVERSES.some(function (u) { return u.id === id; });
  }

  function routeFromHash() {
    var h = window.location.hash.replace("#", "").trim().toLowerCase();
    return isRealm(h) ? h : "portada";
  }

  function render(route) {
    var app = document.getElementById("app");
    if (!app) return;

    if (typeof cleanup === "function") cleanup();
    cleanup = null;
    current = route;

    document.body.setAttribute("data-realm", route);
    CS.mountAmbient(route);
    CS.startParticles(
      document.getElementById("particles-canvas"),
      route === "portada" ? CS.LOBBY_PARTICLES : CS.getUniverseById(route).particulas
    );

    cleanup = route === "portada"
      ? CS.renderPortadaView(app, navigate)
      : CS.renderUniverseView(app, route, navigate);

    CS.updateDock(route);
    window.scrollTo(0, 0);
    document.title = (route === "portada" ? "" : CS.getUniverseById(route).titulo + " · ") + "La Corte de las Sombras — Valeria Danielle Baltazar Jacobo · 18 Años";
  }

  function navigate(target) {
    var next = isRealm(target) ? target : "portada";
    if (next === current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    var from = current;
    CS.playTransition(from, next, function () {
      window.location.hash = next === "portada" ? "" : next;
      render(next);
    });
  }

  CS.navigate = navigate;

  function hideLoader() {
    var loader = document.getElementById("loading-screen");
    if (loader) loader.classList.add("hidden");
  }

  function init() {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    try {
      CS.initGuideState();
      CS.renderRealmDock();
      render(routeFromHash());
      window.addEventListener("hashchange", function () {
        var r = routeFromHash();
        if (r !== current) {
          var from = current;
          CS.playTransition(from, r, function () { render(r); });
        }
      });
    } catch (err) {
      if (window.console) console.error("[La Corte de las Sombras]", err);
    } finally {
      setTimeout(hideLoader, 300);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.CS = window.CS || {});
