/**
 * LA CORTE DE LAS SOMBRAS — TRANSICIONES ENTRE REINOS
 * =====================================================
 * El velo se CIERRA con la forma del reino de origen y se ABRE con la
 * forma del reino de destino:
 *   Espinas  → telón de sombras que se cierra desde los bordes
 *   Abismo   → marea que sube y se retira
 *   Sombras  → luz lunar que desciende
 *   Deseo    → portal dorado circular
 *   Vestíbulo→ fundido
 */
(function (CS) {
  var busy = false;
  var COVER_MS = 650;
  var REVEAL_MS = 800;

  CS.playTransition = function (from, to, swap) {
    var ov = document.getElementById("portal-transition");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ov || reduce || busy) {
      swap();
      return;
    }
    busy = true;

    var u = to === "portada" ? null : CS.getUniverseById(to);
    ov.innerHTML =
      '<div class="pt-bg"></div>' +
      '<div class="pt-center">' +
        '<div class="pt-emblem">' + (u ? CS.getSealHTML(u) : CS.getPalaceCrestSVG()) + "</div>" +
        '<p class="pt-kicker">' + (u ? "Entrando al Reino " + u.orden : "Regresando al") + "</p>" +
        '<p class="pt-title">' + (u ? u.titulo : "Vestíbulo de la Corte") + "</p>" +
      "</div>";

    var base = "pt-active pt-from-" + (from || "portada") + " pt-to-" + to;
    ov.className = base + " pt-cover";

    setTimeout(function () {
      try {
        swap();
      } finally {
        ov.className = base + " pt-reveal";
        setTimeout(function () {
          ov.className = "";
          ov.innerHTML = "";
          busy = false;
        }, REVEAL_MS);
      }
    }, COVER_MS);
  };
})(window.CS = window.CS || {});
