/**
 * LA CORTE DE LAS SOMBRAS — VESTÍBULO (PORTADA PRINCIPAL)
 * ========================================================
 * Primera pantalla cinematográfica: concepto, frase, explicación breve
 * y botón "Explorar los reinos". Sin contador (vive en cada reino).
 */
(function (CS) {
  CS.renderPortadaView = function (root, onNavigate) {
    var c = CS.EVENT_CONFIG.concepto;
    var q = CS.EVENT_CONFIG.quinceanera;
    var f = CS.EVENT_CONFIG.fechaObjetivo;
    var guide = CS.isGuideActive();

    var steps = guide
      ? '<div class="guide-steps guide-only reveal" role="note">' +
          '<p class="guide-steps__label">✦ ' + CS.PRESENTATION.etiqueta + " · Cómo funciona</p>" +
          '<div class="guide-steps__grid">' +
          CS.PRESENTATION.pasosVestibulo.map(function (s) {
            return (
              '<div class="guide-step">' +
                '<span class="guide-step__num">' + s.numero + "</span>" +
                '<p class="guide-step__title">' + s.titulo + "</p>" +
                '<p class="guide-step__text">' + s.texto + "</p>" +
              "</div>"
            );
          }).join("") +
          "</div>" +
        "</div>"
      : "";

    root.innerHTML =
      '<div class="view-container lobby">' +
        '<section class="lobby-hero" id="lobby-hero">' +
          '<div class="lobby-hero__art" aria-hidden="true">' + CS.getLobbyCompositionSVG() + "</div>" +
          '<div class="lobby-hero__content">' +
            '<div class="lobby-crest lobby-anim d1">' + CS.getPalaceCrestSVG() + "</div>" +
            '<p class="lobby-eyebrow lobby-anim d2">' + c.edicion + " · " + q.nombreCompleto + "</p>" +
            '<h1 class="lobby-title lobby-anim d3">' +
              '<span class="lobby-title__line">La Corte</span>' +
              '<span class="lobby-title__small">de las</span>' +
              '<span class="lobby-title__line">Sombras</span>' +
            "</h1>" +
            '<p class="lobby-phrase lobby-anim d4">' + c.citaPortada + "</p>" +
            '<p class="lobby-explain lobby-anim d5">' + c.explicacion + "</p>" +
            '<div class="lobby-actions lobby-anim d6">' +
              '<button type="button" class="btn-lux" data-scroll-to="reinos">Explorar los reinos <span aria-hidden="true">↓</span></button>' +
              '<p class="lobby-date">' + f.diaSemana + " · " + f.fechaLegible + "</p>" +
            "</div>" +
          "</div>" +
          '<button type="button" class="lobby-scroll-cue" data-scroll-to="reinos" aria-label="Desplázate para descubrir los cuatro reinos">' +
            "<span>Descubre los cuatro reinos</span>" +
            '<span class="lobby-scroll-cue__line" aria-hidden="true"></span>' +
          "</button>" +
        "</section>" +

        '<section class="lobby-realms" id="reinos" aria-labelledby="reinos-title">' +
          '<header class="realm-heading reveal">' +
            '<p class="realm-heading__eyebrow">El Vestíbulo de la Corte</p>' +
            '<h2 class="realm-heading__title" id="reinos-title">' + c.invitacionReinos + "</h2>" +
            '<p class="realm-heading__text">' + c.textoReinos + "</p>" +
          "</header>" +
          steps +
          CS.renderGuideNote("portales", "portada", "guide-note--center reveal") +
          CS.renderPortalsGridHTML() +
        "</section>" +

        '<footer class="lobby-footer reveal">' +
          '<p class="lobby-footer__quote">“' + c.fraseBienvenida + '”</p>' +
          '<p class="lobby-footer__sign">' + q.padres + "</p>" +
          CS.renderStudioCreditHTML() +
        "</footer>" +
      "</div>";

    CS.bindNavigationEvents(root, onNavigate);
    CS.bindScrollTo(root);
    CS.mountReveal(root);

    // La barra flotante aparece al dejar atrás la primera pantalla
    var hero = root.querySelector("#lobby-hero");
    var io = null;
    if (hero && "IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        var e = entries[0];
        document.body.classList.toggle("dock-visible", !e.isIntersecting);
      }, { threshold: 0.25 });
      io.observe(hero);
    }

    return function () {
      if (io) io.disconnect();
    };
  };
})(window.CS = window.CS || {});
