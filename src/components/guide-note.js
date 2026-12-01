/**
 * LA CORTE DE LAS SOMBRAS — NOTAS DE LA GUÍA DE PRESENTACIÓN
 * ===========================================================
 * Renderiza las notas explicativas temporales. Si la guía está
 * desactivada (PRESENTATION.enabled = false o ?entrega en la URL)
 * todas las funciones devuelven cadenas vacías.
 */
(function (CS) {
  var MARKS = { portada: "✦", malefica: "❦", ursula: "✧", scar: "☾", jafar: "✶" };

  CS.isGuideActive = function () {
    var P = CS.PRESENTATION;
    if (!P || !P.enabled) return false;
    try {
      if (new URLSearchParams(window.location.search).has(P.parametroEntrega)) return false;
    } catch (e) {}
    return true;
  };

  CS.getGuideText = function (key, realmId) {
    var P = CS.PRESENTATION;
    var byRealm = P.notasPorReino[realmId];
    return (byRealm && byRealm[key]) || P.notas[key] || "";
  };

  CS.renderGuideNote = function (key, realmId, modifier) {
    if (!CS.isGuideActive()) return "";
    var text = CS.getGuideText(key, realmId);
    if (!text) return "";
    return (
      '<aside class="guide-note ' + (modifier || "") + '" role="note">' +
        '<span class="guide-note__label"><span class="guide-note__mark" aria-hidden="true">' + (MARKS[realmId] || "✦") + "</span>" + CS.PRESENTATION.etiqueta + "</span>" +
        '<p class="guide-note__text">' + text + "</p>" +
      "</aside>"
    );
  };

  CS.initGuideState = function () {
    if (!CS.isGuideActive()) {
      document.body.classList.add("guide-off");
      return;
    }
    var hidden = false;
    try { hidden = localStorage.getItem(CS.PRESENTATION.storageKey) === "0"; } catch (e) {}
    document.body.classList.toggle("guide-hidden", hidden);
  };

  CS.toggleGuide = function () {
    var hidden = document.body.classList.toggle("guide-hidden");
    try { localStorage.setItem(CS.PRESENTATION.storageKey, hidden ? "0" : "1"); } catch (e) {}
    return !hidden;
  };
})(window.CS = window.CS || {});
