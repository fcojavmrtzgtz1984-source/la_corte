/**
 * LA CORTE DE LAS SOMBRAS — VISTA DE UN REINO
 * =============================================
 * Estructura común a los cuatro reinos (la personalidad visual la dan
 * ambient.js, ornaments.js y universes.css):
 *   1. Entrada del reino (intro + accesos rápidos)
 *   2. Información del evento (contador + 7 tarjetas)
 *   3. Confirmación de asistencia (contrato / sello / juramento)
 *   4. Galería
 *   5. Continuar hacia otro reino
 */
(function (CS) {
  function card(opts) {
    var u = opts.universe;
    var corner = CS.getCardCornerSVG(u.id);
    return (
      '<article class="event-card reveal' + (opts.full ? " event-card--full" : "") + '">' +
        '<span class="card-corner-wrap card-corner-wrap--tl" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--tr" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--bl" aria-hidden="true">' + corner + "</span>" +
        '<span class="card-corner-wrap card-corner-wrap--br" aria-hidden="true">' + corner + "</span>" +
        '<div class="card-inner">' +
          '<span class="card-crest" aria-hidden="true">' + CS.getCardCrestSVG(u.id) + "</span>" +
          CS.renderGuideNote(opts.key, u.id) +
          '<p class="card-kicker">' + u.etiquetas[opts.key] + "</p>" +
          '<h3 class="card-title">' + opts.title + "</h3>" +
          opts.body +
        "</div>" +
      "</article>"
    );
  }

  function metaList(rows) {
    return (
      '<ul class="card-meta-list">' +
      rows.map(function (r) { return "<li><span>" + r[0] + "</span><strong>" + r[1] + "</strong></li>"; }).join("") +
      "</ul>"
    );
  }

  CS.renderUniverseView = function (root, universeId, onNavigate) {
    var u = CS.getUniverseById(universeId);
    var q = CS.EVENT_CONFIG.quinceanera;
    var t = CS.EVENT_CONFIG.tarjetas;
    var rs = CS.EVENT_CONFIG.rsvp;

    var itinerary = t.itinerario.eventos.map(function (ev, i) {
      return (
        '<li class="itinerary-item">' +
          '<span class="itinerary-time">' + ev.hora + "</span>" +
          '<span class="itinerary-dot" aria-hidden="true"></span>' +
          '<div class="itinerary-copy"><p class="itinerary-title">' + ev.titulo + '</p><p class="itinerary-detail">' + ev.detalle + "</p></div>" +
        "</li>"
      );
    }).join("");

    var familyRows = [];
    if (q.madre) familyRows.push(["Su madre", q.madre]);
    if (q.padre) familyRows.push(["Su padre", q.padre]);
    if (!q.madre && !q.padre && q.padres) familyRows.push(["Sus padres", q.padres]);
    if (q.padrinos) familyRows.push(["Sus padrinos", q.padrinos]);

    var cards = [
      card({
        universe: u, key: "invitacionFormal", title: t.invitacionFormal.titulo, full: true,
        body:
          '<p class="card-highlight">' + t.invitacionFormal.destacado + "</p>" +
          '<p class="card-name">' + q.nombreCompleto + "</p>" +
          '<p class="card-text">' + t.invitacionFormal.contenido + "</p>" +
          (familyRows.length ? metaList(familyRows) : ""),
      }),
      card({
        universe: u, key: "fechaHora", title: t.fechaHora.titulo,
        body:
          '<p class="card-highlight">' + t.fechaHora.fecha + "</p>" +
          metaList([["Horario", t.fechaHora.hora]]) +
          '<p class="card-text">' + t.fechaHora.contenido + "</p>",
      }),
      card({
        universe: u, key: "ceremoniaReligiosa", title: t.ceremoniaReligiosa.titulo,
        body:
          '<p class="card-highlight">' + t.ceremoniaReligiosa.recinto + "</p>" +
          metaList([["Hora", t.ceremoniaReligiosa.hora], ["Dirección", t.ceremoniaReligiosa.direccion]]) +
          '<p class="card-text">' + t.ceremoniaReligiosa.contenido + "</p>",
      }),
      card({
        universe: u, key: "recepcion", title: t.recepcion.titulo,
        body:
          '<p class="card-highlight">' + t.recepcion.recinto + "</p>" +
          metaList([["Hora", t.recepcion.hora], ["Dirección", t.recepcion.direccion]]) +
          '<p class="card-text">' + t.recepcion.contenido + "</p>",
      }),
      card({
        universe: u, key: "ubicacion", title: t.ubicacion.titulo,
        body:
          '<p class="card-highlight">' + t.ubicacion.ciudad + "</p>" +
          metaList([["Acceso", t.ubicacion.referencia]]) +
          '<p class="card-text">' + t.ubicacion.contenido + "</p>" +
          '<span class="card-map-demo" aria-label="Mapa disponible en la versión final">Mapa interactivo disponible en la versión final</span>',
      }),
      card({
        universe: u, key: "codigoVestimenta", title: t.codigoVestimenta.titulo,
        body:
          '<p class="card-highlight">' + t.codigoVestimenta.etiqueta + "</p>" +
          metaList([["Tonos sugeridos", t.codigoVestimenta.paletaSugerida], ["Nota", t.codigoVestimenta.restriccion]]) +
          '<p class="card-text">' + t.codigoVestimenta.contenido + "</p>",
      }),
      card({
        universe: u, key: "itinerario", title: t.itinerario.titulo,
        body: '<ol class="itinerary-list">' + itinerary + "</ol>",
      }),
    ].join("");

    var others = CS.UNIVERSES.filter(function (x) { return x.id !== u.id; }).map(function (x) {
      var xCorner = CS.getCardCornerSVG(x.id);
      return (
        '<button type="button" class="continue-card continue-card--' + x.id + '" data-universe="' + x.id + '" data-nav-universe="' + x.id + '">' +
          '<span class="continue-card__corner continue-card__corner--tl" aria-hidden="true">' + xCorner + "</span>" +
          '<span class="continue-card__corner continue-card__corner--tr" aria-hidden="true">' + xCorner + "</span>" +
          '<span class="continue-card__edge" aria-hidden="true"></span>' +
          '<span class="continue-card__emblem" aria-hidden="true">' + CS.getSealHTML(x) + "</span>" +
          '<span class="continue-card__copy">' +
            '<span class="continue-card__order">Reino ' + x.orden + "</span>" +
            '<span class="continue-card__title">' + x.titulo + "</span>" +
            '<span class="continue-card__amb">' + x.ambientacion + "</span>" +
          "</span>" +
          '<span class="continue-card__arrow" aria-hidden="true">→</span>' +
        "</button>"
      );
    }).join("");

    var heroBackdropHTML = "";
    if (u.encabezadoVideo) {
      heroBackdropHTML =
        '<div class="realm-hero__backdrop" aria-hidden="true">' +
          '<video class="realm-hero__video" src="' + u.encabezadoVideo + '" ' +
            (u.encabezadoImagen ? 'poster="' + u.encabezadoImagen + '" ' : "") +
            'autoplay muted loop playsinline preload="auto" style="object-position:' + (u.encabezadoFoco || "center center") + ';"></video>' +
          '<div class="realm-hero__scrim"></div>' +
        "</div>";
    } else if (u.encabezadoImagen) {
      heroBackdropHTML =
        '<div class="realm-hero__backdrop" aria-hidden="true">' +
          '<img class="realm-hero__img" src="' + u.encabezadoImagen + '" alt="" loading="eager" decoding="async" style="object-position:' + (u.encabezadoFoco || "center center") + ';" />' +
          '<div class="realm-hero__scrim"></div>' +
        "</div>";
    }

    var heroArtHTML = (u.encabezadoVideo || u.encabezadoImagen)
      ? '<div class="realm-hero__seal" aria-hidden="true">' + CS.getSealHTML(u) + "</div>"
      : '<div class="realm-hero__art">' + CS.getUniverseHeroArtSVG(u.id) + "</div>";

    root.innerHTML =
      '<div class="view-container realm realm--' + u.id + '">' +
        // 1. Entrada
        '<section class="realm-hero' + ((u.encabezadoVideo || u.encabezadoImagen) ? " realm-hero--scenic" : "") + '" id="entrada">' +
          heroBackdropHTML +
          '<div class="realm-hero__inner">' +
            heroArtHTML +
            '<p class="realm-hero__order">Reino ' + u.orden + " · " + q.nombreCorto + " · " + q.edad + " Años</p>" +
            '<h1 class="realm-hero__title">' + u.titulo + "</h1>" +
            '<p class="realm-hero__subtitle">' + u.subtitulo + "</p>" +
            '<p class="realm-hero__intro">' + u.intro + "</p>" +
            '<nav class="realm-hero__index" aria-label="Secciones de este reino">' +
              '<button type="button" class="realm-chip" data-scroll-to="info">Información del evento</button>' +
              '<button type="button" class="realm-chip" data-scroll-to="confirmacion">Confirmar asistencia</button>' +
              '<button type="button" class="realm-chip" data-scroll-to="galeria">Galería</button>' +
            "</nav>" +
            CS.renderGuideNote("hero", u.id, "guide-note--center") +
          "</div>" +
          '<button type="button" class="realm-hero__cue" data-scroll-to="info" aria-label="Ir a la información del evento"><span></span></button>' +
        "</section>" +

        // 2. Información del evento
        '<section class="realm-section" id="info" aria-labelledby="info-title">' +
          '<header class="realm-heading reveal">' +
            '<p class="realm-heading__eyebrow">' + u.textos.infoEyebrow + "</p>" +
            '<h2 class="realm-heading__title" id="info-title">' + u.textos.infoTitulo + "</h2>" +
            '<span class="realm-heading__crest" aria-hidden="true">' + CS.getCardCrestSVG(u.id) + "</span>" +
          "</header>" +
          CS.renderCountdownHTML(u.textos.countdownTitulo, u.id) +
          '<div class="cards-grid">' + cards + "</div>" +
        "</section>" +

        // 3. Confirmación
        '<section class="realm-section" id="confirmacion" aria-labelledby="rsvp-title">' +
          '<header class="realm-heading reveal">' +
            '<p class="realm-heading__eyebrow">' + u.textos.rsvpEyebrow + "</p>" +
            '<h2 class="realm-heading__title" id="rsvp-title">' + u.textos.rsvpTitulo + "</h2>" +
          "</header>" +
          '<div class="pact reveal">' +
            CS.renderGuideNote("rsvp", u.id, "guide-note--wide") +
            '<div class="pact__grid">' +
              '<div class="pact__intro">' +
                '<span class="pact__seal" aria-hidden="true">' + CS.getSealHTML(u) + "</span>" +
                '<p class="pact__text">' + u.textos.rsvpTexto + "</p>" +
                metaList([
                  ["Fecha límite", t.confirmacion.fechaLimite],
                  ["Dudas", rs.telefonoContacto],
                  ["Correo", rs.emailContacto],
                ]) +
              "</div>" +
              '<div class="pact__form">' + CS.renderRsvpFormHTML(u) + "</div>" +
            "</div>" +
          "</div>" +
        "</section>" +

        // 4. Galería
        '<section class="realm-section" id="galeria" aria-labelledby="gal-title">' +
          '<header class="realm-heading reveal">' +
            '<p class="realm-heading__eyebrow">' + u.textos.galeriaEyebrow + "</p>" +
            '<h2 class="realm-heading__title" id="gal-title">' + u.textos.galeriaTitulo + "</h2>" +
          "</header>" +
          CS.renderGuideNote("galeria", u.id, "guide-note--center reveal") +
          CS.renderGalleryGridHTML() +
        "</section>" +

        // 5. Continuar (Altar ceremonial de portales)
        '<section class="realm-section realm-continue" aria-labelledby="cont-title">' +
          '<div class="continue-altar reveal">' +
            '<span class="card-corner-wrap card-corner-wrap--tl" aria-hidden="true">' + CS.getCardCornerSVG(u.id) + "</span>" +
            '<span class="card-corner-wrap card-corner-wrap--tr" aria-hidden="true">' + CS.getCardCornerSVG(u.id) + "</span>" +
            '<span class="card-corner-wrap card-corner-wrap--bl" aria-hidden="true">' + CS.getCardCornerSVG(u.id) + "</span>" +
            '<span class="card-corner-wrap card-corner-wrap--br" aria-hidden="true">' + CS.getCardCornerSVG(u.id) + "</span>" +
            '<div class="continue-altar__frieze" aria-hidden="true">' +
              '<span class="continue-altar__line"></span>' +
              '<span class="continue-altar__medallion">' + CS.getSealHTML(u) + "</span>" +
              '<span class="continue-altar__line"></span>' +
            "</div>" +
            '<header class="realm-heading">' +
              '<p class="realm-heading__eyebrow">Los cuatro reinos</p>' +
              '<h2 class="realm-heading__title" id="cont-title">' + u.textos.continuar + "</h2>" +
            "</header>" +
            CS.renderGuideNote("continuar", u.id, "guide-note--center") +
            '<div class="continue-grid">' + others + "</div>" +
            '<div class="continue-plinth">' +
              '<button type="button" class="btn-ghost" data-nav-home>← Volver al vestíbulo</button>' +
            "</div>" +
          "</div>" +
          '<footer class="realm-footer reveal">' + CS.renderStudioCreditHTML() + "</footer>" +
        "</section>" +
      "</div>";

    CS.bindNavigationEvents(root, onNavigate);
    CS.bindScrollTo(root);
    CS.mountReveal(root);
    var stopCountdown = CS.mountCountdown(root);
    CS.mountRsvpForm(root, u.id);
    var stopGallery = CS.mountGallery(root);

    var stopHeroVideo = CS.mountHeroVideo(
      root.querySelector(".realm-hero__video"),
      root.querySelector("#entrada")
    );

    return function () {
      stopHeroVideo();
      stopCountdown();
      stopGallery();
    };
  };
})(window.CS = window.CS || {});
