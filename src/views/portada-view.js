/**
 * LA CORTE DE LAS SOMBRAS — VESTÍBULO (EL GRAN SALÓN)
 * ====================================================
 * Primera pantalla cinematográfica con el video del Gran Salón en bucle,
 * el título de la experiencia y los cuatro sellos ceremoniales suspendidos
 * como accesos interactivos directos a cada reino.
 */
(function (CS) {
  CS.renderPortadaView = function (root, onNavigate) {
    var c = CS.EVENT_CONFIG.concepto;
    var q = CS.EVENT_CONFIG.quinceanera;
    var f = CS.EVENT_CONFIG.fechaObjetivo;
    var guide = CS.isGuideActive();

    var suspendedSeals = CS.UNIVERSES.map(function (u, idx) {
      return (
        '<button type="button" class="hall-seal hall-seal--' + u.id + '" ' +
          'style="--seal-delay:' + (idx * -1.4) + 's;" ' +
          'data-nav-universe="' + u.id + '" ' +
          'aria-label="Ingresar a ' + u.titulo + '">' +
          '<span class="hall-seal__aura" aria-hidden="true"></span>' +
          '<span class="hall-seal__ring" aria-hidden="true"></span>' +
          '<span class="hall-seal__medallion">' + CS.getSealHTML(u) + "</span>" +
          '<span class="hall-seal__shadow" aria-hidden="true"></span>' +
          '<span class="hall-seal__meta">' +
            '<span class="hall-seal__order">Reino ' + u.orden + "</span>" +
            '<span class="hall-seal__name">' + u.titulo + "</span>" +
            '<span class="hall-seal__sub">' + u.nombreCorto + "</span>" +
          "</span>" +
        "</button>"
      );
    }).join("");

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
        '<section class="lobby-hero lobby-hero--hall" id="lobby-hero">' +
          '<div class="lobby-hero__backdrop" aria-hidden="true">' +
            '<video class="lobby-hero__video" src="./assets/headers/vestibulo.mp4" poster="./assets/headers/vestibulo-hero.webp" autoplay muted loop playsinline preload="auto"></video>' +
            '<div class="lobby-hero__scrim"></div>' +
          "</div>" +

          '<div class="lobby-studio-badge lobby-anim d1" aria-label="K4 Code Studio">' +
            '<img class="lobby-studio-badge__img" src="./assets/brand/k4-logo-negro.jpg" alt="K4 Code Studio" width="640" height="526" decoding="async" />' +
          "</div>" +

          '<div class="lobby-hero__content">' +
            '<p class="lobby-eyebrow lobby-anim d1">' + c.edicion + " · " + c.titulo + "</p>" +
            '<h1 class="lobby-title lobby-anim d2">' +
              '<span class="lobby-title__line">' + q.nombreLineas[0] + "</span>" +
              '<span class="lobby-title__surname">' + q.nombreLineas[1] + "</span>" +
            "</h1>" +
            '<p class="lobby-phrase lobby-anim d3">«' + c.citaPortada + "»</p>" +
            '<p class="lobby-welcome lobby-anim d4">' + c.fraseBienvenida + "</p>" +
            '<p class="lobby-date lobby-anim d4">' + f.diaSemana + " · " + f.fechaLegible + "</p>" +
          "</div>" +

          '<div class="hall-seals-wrap lobby-anim d5">' +
            '<p class="hall-seals-cue">Selecciona un sello para ingresar a su reino</p>' +
            '<div class="hall-seals-stage" role="navigation" aria-label="Sellos de los cuatro reinos">' +
              suspendedSeals +
            "</div>" +
          "</div>" +

          '<button type="button" class="lobby-scroll-cue" data-scroll-to="reinos" aria-label="Explorar detalles de los cuatro reinos">' +
            "<span>Explorar los reinos</span>" +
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
          '<p class="lobby-footer__quote">“' + c.citaPortada + '”</p>' +
          (q.madre || q.padre
            ? '<p class="lobby-footer__sign">' + [q.madre, q.padre].filter(Boolean).join(" &nbsp;✦&nbsp; ") + "</p>"
            : (q.padres ? '<p class="lobby-footer__sign">' + q.padres + "</p>" : "")) +
          CS.renderStudioCreditHTML() +
        "</footer>" +
      "</div>";

    CS.bindNavigationEvents(root, onNavigate);
    CS.bindScrollTo(root);
    CS.mountReveal(root);

    var hallVideo = root.querySelector(".lobby-hero__video");
    if (hallVideo) {
      hallVideo.muted = true;
      hallVideo.loop = true;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var playPromise = hallVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }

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
      if (hallVideo) {
        hallVideo.pause();
        hallVideo.removeAttribute("src");
        hallVideo.load();
      }
      if (io) io.disconnect();
    };
  };
})(window.CS = window.CS || {});
