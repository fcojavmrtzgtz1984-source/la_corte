/**
 * LA CORTE DE LAS SOMBRAS — CONTADOR REGRESIVO (COMPARTIDO)
 * ==========================================================
 * Un solo componente y un solo temporizador para toda la aplicación.
 * La fecha objetivo se lee de EVENT_CONFIG.fechaObjetivo.isoMexico
 * (con desfase -06:00, hora del centro de México), por lo que el
 * resultado es el mismo sin importar la zona horaria del dispositivo.
 */
(function (CS) {
  var timer = null;

  function pad(n) { return String(Math.max(0, n)).padStart(2, "0"); }

  function remaining() {
    var diff = Math.max(0, new Date(CS.EVENT_CONFIG.fechaObjetivo.isoMexico).getTime() - Date.now());
    return {
      dias: Math.floor(diff / 86400000),
      horas: Math.floor((diff / 3600000) % 24),
      minutos: Math.floor((diff / 60000) % 60),
      segundos: Math.floor((diff / 1000) % 60),
    };
  }

  CS.renderCountdownHTML = function (title, realmId) {
    var f = CS.EVENT_CONFIG.fechaObjetivo;
    var corner = CS.getCardCornerSVG(realmId);
    function box(key, label) {
      return (
        '<div class="countdown-box">' +
          '<span class="countdown-value" data-cd="' + key + '">--</span>' +
          '<span class="countdown-sep" aria-hidden="true"></span>' +
          '<span class="countdown-label">' + label + "</span>" +
        "</div>"
      );
    }
    return (
      '<div class="countdown-block reveal" aria-label="Cuenta regresiva para la celebración">' +
        '<span class="card-corner-wrap card-corner-wrap--tl" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--tr" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--bl" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--br" aria-hidden="true">' + corner + "</span>" +
        '<div class="countdown-inner">' +
          '<span class="card-crest" aria-hidden="true">' + CS.getCardCrestSVG(realmId) + "</span>" +
          CS.renderGuideNote("countdown", realmId, "guide-note--center") +
          '<p class="countdown-eyebrow">' + title + "</p>" +
          '<div class="countdown-grid" data-countdown-grid>' +
            box("dias", "Días") + box("horas", "Horas") + box("minutos", "Minutos") + box("segundos", "Segundos") +
          "</div>" +
          '<p class="countdown-meta">' + f.diaSemana + " " + f.fechaLegible + " · " + f.horaLegible + " · Hora del centro de México</p>" +
        "</div>" +
      "</div>"
    );
  };

  CS.mountCountdown = function (container) {
    if (timer) clearInterval(timer);
    timer = null;
    var root = container.querySelector("[data-countdown-grid]");
    if (!root) return function () {};

    var els = {
      dias: root.querySelector('[data-cd="dias"]'),
      horas: root.querySelector('[data-cd="horas"]'),
      minutos: root.querySelector('[data-cd="minutos"]'),
      segundos: root.querySelector('[data-cd="segundos"]'),
    };

    function update() {
      var t = remaining();
      els.dias.textContent = String(t.dias);
      els.horas.textContent = pad(t.horas);
      els.minutos.textContent = pad(t.minutos);
      els.segundos.textContent = pad(t.segundos);
    }
    update();
    timer = setInterval(update, 1000);
    return function () {
      if (timer) clearInterval(timer);
      timer = null;
    };
  };
})(window.CS = window.CS || {});
