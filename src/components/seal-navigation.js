/**
 * LA CORTE DE LAS SOMBRAS — SISTEMA FUTURO DE SELLOS (RESERVADO)
 * ================================================================
 * Permanece inactivo en esta fase para que los sellos no aparezcan.
 */
(function (CS) {
  CS.SEAL_SYSTEM_ENABLED = false;

  CS.renderFutureSealsGridHTML = function () {
    if (!CS.SEAL_SYSTEM_ENABLED) return "";
    return (
      '<div class="future-seals-grid">' +
      CS.UNIVERSES.map(function (u) {
        return (
          '<button type="button" class="future-seal-btn" data-nav-universe="' + u.id + '">' +
          (u.selloReservado ? '<img src="' + u.selloReservado + '" alt="' + u.titulo + '" loading="lazy" />' : "") +
          "<span>" + u.titulo + "</span>" +
          "</button>"
        );
      }).join("") +
      "</div>"
    );
  };
})(window.CS = window.CS || {});
