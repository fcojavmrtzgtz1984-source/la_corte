/**
 * LA CORTE DE LAS SOMBRAS — ARTE ORNAMENTAL SVG ORIGINAL
 * ======================================================
 * Ilustraciones vectoriales propias. Ningún personaje protegido se
 * representa: la identidad nace de arquitectura, flora, astros y geometría.
 */
(function (CS) {
  CS.getPalaceCrestSVG = function () {
    return (
      '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="60" cy="60" r="54" stroke="#D4AF37" stroke-width="1" stroke-opacity="0.45" stroke-dasharray="3 4"/>' +
        '<circle cx="60" cy="60" r="44" stroke="#D4AF37" stroke-width="1.2" stroke-opacity="0.7"/>' +
        '<path d="M60 12L67 28L84 22L74 38L92 44L74 54L80 72L60 62L40 72L46 54L28 44L46 38L36 22L53 28L60 12Z" stroke="#FDE68A" stroke-width="1.3" fill="rgba(212,175,55,0.12)"/>' +
        '<path d="M44 78H76L72 90H48L44 78Z" stroke="#D4AF37" stroke-width="1.2" fill="rgba(212,175,55,0.18)"/>' +
        '<circle cx="60" cy="48" r="5" fill="#FDE68A"/>' +
        '<circle cx="60" cy="98" r="2.5" fill="#D4AF37"/>' +
      "</svg>"
    );
  };

  CS.getEyeSVG = function () {
    return (
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M3 16C7 9 11.5 6.5 16 6.5S25 9 29 16C25 23 20.5 25.5 16 25.5S7 23 3 16Z" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="16" cy="16" r="4.5" stroke="currentColor" stroke-width="1.5"/>' +
        '<circle cx="16" cy="16" r="1.6" fill="currentColor"/>' +
        '<path class="eye-slash" d="M6 27L26 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
      "</svg>"
    );
  };

  /* ── Composición principal del vestíbulo: palacio de cuatro torres ── */
  CS.getLobbyCompositionSVG = function () {
    return (
      '<svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        "<defs>" +
          '<radialGradient id="lb-eclipse" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0" stop-color="#FDE68A" stop-opacity="0.32"/>' +
            '<stop offset="0.55" stop-color="#D4AF37" stop-opacity="0.08"/>' +
            '<stop offset="1" stop-color="#D4AF37" stop-opacity="0"/>' +
          "</radialGradient>" +
          '<linearGradient id="lb-t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10B981" stop-opacity="0.5"/><stop offset="0.6" stop-color="#062016"/><stop offset="1" stop-color="#030806"/></linearGradient>' +
          '<linearGradient id="lb-t2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF6" stop-opacity="0.55"/><stop offset="0.6" stop-color="#140B33"/><stop offset="1" stop-color="#05040F"/></linearGradient>' +
          '<linearGradient id="lb-t3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ADE80" stop-opacity="0.45"/><stop offset="0.6" stop-color="#0B1E10"/><stop offset="1" stop-color="#040805"/></linearGradient>' +
          '<linearGradient id="lb-t4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F59E0B" stop-opacity="0.5"/><stop offset="0.6" stop-color="#2A0A16"/><stop offset="1" stop-color="#0A0306"/></linearGradient>' +
          '<linearGradient id="lb-gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDE68A" stop-opacity="0.35"/><stop offset="1" stop-color="#FDE68A" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="lb-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05050A" stop-opacity="0"/><stop offset="0.45" stop-color="#05050A" stop-opacity="0.85"/><stop offset="1" stop-color="#05050A"/></linearGradient>' +
        "</defs>" +

        // Eclipse dorado
        '<circle cx="720" cy="250" r="250" fill="url(#lb-eclipse)"/>' +
        '<circle class="lb-ring" cx="720" cy="250" r="150" stroke="#D4AF37" stroke-opacity="0.38"/>' +
        '<circle class="lb-ring lb-ring--slow" cx="720" cy="250" r="168" stroke="#D4AF37" stroke-opacity="0.22" stroke-dasharray="2 9"/>' +

        // Torre I — espinas (gótica)
        '<path d="M250 600V350L290 300L310 190L330 300L370 350V600Z" fill="url(#lb-t1)" stroke="#34D399" stroke-opacity="0.45"/>' +
        '<path d="M250 380l-18-8 18-6M370 400l18-8-18-6M262 450l-16-7 16-6M358 470l16-7-16-6" stroke="#34D399" stroke-opacity="0.55"/>' +
        '<path class="lb-window lb-window--1" d="M296 420V392Q310 372 324 392V420Z" fill="#34D399"/>' +

        // Torre II — abismo (cúpula ondulada)
        '<path d="M470 600V330Q470 290 500 268Q520 240 530 214Q540 240 560 268Q590 290 590 330V600Z" fill="url(#lb-t2)" stroke="#2DD4BF" stroke-opacity="0.45"/>' +
        '<path d="M470 360Q485 350 500 360T530 360T560 360T590 360" stroke="#2DD4BF" stroke-opacity="0.5"/>' +
        '<circle class="lb-window lb-window--2" cx="530" cy="410" r="13" fill="#A78BFA"/>' +

        // Puerta central del vestíbulo
        '<path d="M630 600V400Q630 310 720 280Q810 310 810 400V600Z" fill="#07060C" stroke="#D4AF37" stroke-opacity="0.65" stroke-width="1.4"/>' +
        '<path d="M652 600V408Q652 330 720 304Q788 330 788 408V600Z" fill="url(#lb-gate)" stroke="#FDE68A" stroke-opacity="0.35"/>' +
        '<path d="M720 330L736 352L720 374L704 352Z" stroke="#FDE68A" stroke-opacity="0.8" fill="rgba(212,175,55,0.18)"/>' +

        // Torre III — sombras (pináculo de roca con acacia)
        '<path d="M860 600L874 420L896 376L926 352L956 380L972 440L984 600Z" fill="url(#lb-t3)" stroke="#4ADE80" stroke-opacity="0.4"/>' +
        '<path d="M926 352V318M926 326L910 312M926 322L944 310" stroke="#86EFAC" stroke-opacity="0.75" stroke-linecap="round"/>' +
        '<ellipse cx="926" cy="306" rx="34" ry="8" fill="rgba(34,197,94,0.25)" stroke="#86EFAC" stroke-opacity="0.6"/>' +
        '<path class="lb-window lb-window--3" d="M912 470V448Q926 432 940 448V470Z" fill="#86EFAC"/>' +

        // Torre IV — deseo (cúpula oriental y minarete)
        '<path d="M1080 600V352Q1080 316 1110 296Q1138 262 1140 222Q1142 262 1170 296Q1200 316 1200 352V600Z" fill="url(#lb-t4)" stroke="#F59E0B" stroke-opacity="0.5"/>' +
        '<path d="M1226 600V330L1236 300L1246 330V600Z" fill="url(#lb-t4)" stroke="#D4AF37" stroke-opacity="0.45"/>' +
        '<circle cx="1140" cy="214" r="4" fill="#FDE68A"/>' +
        '<path class="lb-window lb-window--4" d="M1124 430V400Q1140 380 1156 400V430Z" fill="#FBBF24"/>' +

        // Bruma y suelo
        '<rect x="0" y="380" width="1440" height="220" fill="url(#lb-ground)"/>' +
      "</svg>"
    );
  };

  CS.renderStudioCreditHTML = function () {
    return (
      '<div class="studio-credit" aria-label="Créditos de diseño y desarrollo">' +
        '<div class="studio-logo-frame">' +
          '<img class="studio-logo-img" src="./assets/brand/k4-logo-negro.jpg" alt="K4 Code Studio — Creatividad que deja huella" width="640" height="526" loading="lazy" decoding="async" />' +
        "</div>" +
        '<p class="studio-author">Creado y diseñado por Francisco Javier Martínez Gutiérrez</p>' +
      "</div>"
    );
  };

  CS.getSealHTML = function (universe, cls) {
    if (universe && universe.selloImagen) {
      return (
        '<img class="seal-img ' + (cls || "") + '" src="' + universe.selloImagen +
        '" alt="Sello de ' + universe.titulo + '" width="256" height="256" decoding="async" />'
      );
    }
    return CS.getPortalEmblemSVG(universe ? universe.id : "");
  };

  CS.getPortalEmblemSVG = function (universeId) {
    if (universeId === "malefica") {
      return (
        '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M32 6C24 18 14 26 14 42C14 50 22 56 32 56C42 56 50 50 50 42C50 26 40 18 32 6Z" stroke="#34D399" stroke-width="1.6" fill="rgba(16,185,129,0.14)"/>' +
          '<path d="M20 46C24 34 28 24 32 14C36 24 40 34 44 46" stroke="#C9A84C" stroke-width="1.3"/>' +
          '<path d="M12 34L22 30M52 34L42 30M16 22L25 25M48 22L39 25" stroke="#34D399" stroke-width="1.3" stroke-linecap="round"/>' +
          '<circle cx="32" cy="36" r="3.5" fill="#34D399"/>' +
        "</svg>"
      );
    }
    if (universeId === "ursula") {
      return (
        '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<circle cx="32" cy="26" r="14" stroke="#2DD4BF" stroke-width="1.6" fill="rgba(139,92,246,0.2)"/>' +
          '<circle cx="32" cy="26" r="6" fill="#E2E8F0" fill-opacity="0.9"/>' +
          '<path d="M10 42C16 36 22 46 28 40C34 34 40 46 46 40C50 36 54 40 56 42" stroke="#2DD4BF" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M14 51C20 46 26 54 32 49C38 44 44 54 50 49" stroke="#A78BFA" stroke-width="1.4" stroke-linecap="round"/>' +
        "</svg>"
      );
    }
    if (universeId === "scar") {
      return (
        '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<circle cx="46" cy="16" r="8" fill="#D9F99D" fill-opacity="0.28" stroke="#86EFAC" stroke-width="1.4"/>' +
          '<path d="M6 50H58" stroke="#22C55E" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M30 50V32M30 36L18 28M30 36L42 28" stroke="#86EFAC" stroke-width="1.6" stroke-linecap="round"/>' +
          '<ellipse cx="30" cy="26" rx="18" ry="6" stroke="#22C55E" stroke-width="1.4" fill="rgba(34,197,94,0.16)"/>' +
          '<path d="M38 50L44 40L50 44L56 38L60 50" stroke="#4D7C0F" stroke-width="1.3" fill="rgba(22,101,52,0.35)"/>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M16 54V28C16 18 24 12 32 8C40 12 48 18 48 28V54" stroke="#D4AF37" stroke-width="1.6" fill="rgba(159,18,57,0.18)"/>' +
        '<path d="M24 54V32C24 25 28 21 32 18C36 21 40 25 40 32V54" stroke="#FBBF24" stroke-width="1.3"/>' +
        '<path d="M22 44H42L38 50H26L22 44Z" fill="rgba(212,175,55,0.3)" stroke="#D4AF37" stroke-width="1.2"/>' +
        '<circle cx="32" cy="30" r="3" fill="#FBBF24"/>' +
      "</svg>"
    );
  };

  CS.getUniverseHeroArtSVG = function (universeId) {
    if (universeId === "malefica") {
      return (
        '<svg viewBox="0 0 520 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path class="draw" pathLength="1" d="M20 140C90 95 140 40 260 14C380 40 430 95 500 140" stroke="#10B981" stroke-width="1.5" stroke-opacity="0.8"/>' +
          '<path class="draw draw--late" pathLength="1" d="M60 140C120 100 175 62 260 36C345 62 400 100 460 140" stroke="#C9A84C" stroke-width="1.1" stroke-opacity="0.65"/>' +
          '<path d="M130 92L114 76M175 68L166 48M390 92L406 76M345 68L354 48M95 116L78 106M425 116L442 106" stroke="#34D399" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M148 38C156 32 164 34 168 40C172 34 180 32 188 38C178 40 172 44 168 48C164 44 158 40 148 38Z" fill="#34D399" fill-opacity="0.65"/>' +
          '<path d="M332 42C340 36 348 38 352 44C356 38 364 36 372 42C362 44 356 48 352 52C348 48 342 44 332 42Z" fill="#A78BFA" fill-opacity="0.6"/>' +
          '<circle cx="260" cy="66" r="18" stroke="#34D399" stroke-width="1.3" fill="rgba(16,185,129,0.14)"/>' +
          '<path d="M260 50L270 66L260 82L250 66Z" fill="rgba(201,168,76,0.35)" stroke="#C9A84C"/>' +
        "</svg>"
      );
    }
    if (universeId === "ursula") {
      return (
        '<svg viewBox="0 0 520 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path class="draw" pathLength="1" d="M10 115C75 85 130 130 195 98C260 66 320 128 385 96C440 70 480 102 510 92" stroke="#2DD4BF" stroke-width="1.6" stroke-opacity="0.8"/>' +
          '<path class="draw draw--late" pathLength="1" d="M30 132C95 104 155 140 225 112C295 84 355 136 420 108C465 90 490 115 510 110" stroke="#A78BFA" stroke-width="1.3" stroke-opacity="0.7"/>' +
          '<path d="M236 82Q260 40 284 82Z" fill="rgba(139,92,246,0.2)" stroke="#CBD5E1" stroke-width="1.2"/>' +
          '<path d="M260 82V48M248 80L240 56M272 80L280 56" stroke="#CBD5E1" stroke-opacity="0.6"/>' +
          '<circle cx="260" cy="34" r="9" fill="#E2E8F0" fill-opacity="0.9"/>' +
          '<circle cx="155" cy="48" r="5" stroke="#2DD4BF" stroke-opacity="0.8"/>' +
          '<circle cx="365" cy="42" r="6" stroke="#A78BFA" stroke-opacity="0.8"/>' +
          '<circle cx="200" cy="26" r="3" stroke="#CBD5E1"/>' +
          '<circle cx="322" cy="22" r="3.5" stroke="#2DD4BF"/>' +
        "</svg>"
      );
    }
    if (universeId === "scar") {
      return (
        '<svg viewBox="0 0 520 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<circle cx="400" cy="42" r="26" fill="rgba(217,249,157,0.18)" stroke="#86EFAC" stroke-width="1.4"/>' +
          '<circle cx="392" cy="36" r="5" fill="rgba(34,197,94,0.25)"/>' +
          '<path d="M10 140L78 102L146 118L210 88L278 140Z" fill="rgba(22,101,52,0.4)" stroke="#22C55E" stroke-width="1.1" stroke-opacity="0.7"/>' +
          '<path d="M290 140L352 96L428 112L510 78V140Z" fill="rgba(13,26,16,0.7)" stroke="#4D7C0F" stroke-width="1.2"/>' +
          '<path d="M175 135V82M175 94L142 74M175 90L210 72" stroke="#86EFAC" stroke-width="1.7" stroke-linecap="round"/>' +
          '<path d="M112 70Q140 52 175 56Q212 52 240 70Q210 78 175 76Q140 78 112 70Z" fill="rgba(34,197,94,0.22)" stroke="#22C55E" stroke-width="1.2"/>' +
          '<path d="M248 52L256 38L264 48L272 38L280 52H248Z" stroke="#B49446" stroke-width="1.3" fill="rgba(180,148,70,0.22)"/>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 520 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path class="draw" pathLength="1" d="M130 140V76C130 44 190 22 260 12C330 22 390 44 390 76V140" stroke="#D4AF37" stroke-width="1.5"/>' +
        '<path class="draw draw--late" pathLength="1" d="M175 140V84C175 58 214 40 260 32C306 40 345 58 345 84V140" stroke="#F59E0B" stroke-width="1.1" stroke-opacity="0.75"/>' +
        '<polygon points="260,46 278,64 260,82 242,64" stroke="#FDE68A" stroke-width="1.2" fill="rgba(212,175,55,0.2)"/>' +
        '<path d="M236 112H284L276 124H244L236 112Z" fill="rgba(212,175,55,0.35)" stroke="#D4AF37" stroke-width="1.2"/>' +
        '<path d="M284 116Q298 114 304 104" stroke="#D4AF37" stroke-width="1.2"/>' +
        '<path d="M260 108C252 96 270 90 260 80" stroke="#F59E0B" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M60 140C80 120 70 100 92 90S110 60 96 44" stroke="#BE123C" stroke-opacity="0.6" stroke-width="1.2"/>' +
        '<path d="M460 140C440 120 450 100 428 90S410 60 424 44" stroke="#BE123C" stroke-opacity="0.6" stroke-width="1.2"/>' +
      "</svg>"
    );
  };

  /* ── Remate superior de cada tarjeta (distinto por reino) ── */
  CS.getCardCrestSVG = function (universeId) {
    if (universeId === "malefica") {
      return (
        '<svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path class="crest-draw" pathLength="1" d="M6 26C40 26 52 12 80 12C108 12 120 26 154 26" stroke="#34D399" stroke-width="1.4"/>' +
          '<path d="M30 22l-4-8 7 5M50 16l-2-9 6 7M110 16l2-9-6 7M130 22l4-8-7 5" fill="#34D399" stroke="#34D399" stroke-width="0.8"/>' +
          '<path d="M80 4L88 14L80 24L72 14Z" fill="rgba(201,168,76,0.3)" stroke="#C9A84C" stroke-width="1.2"/>' +
          '<circle cx="80" cy="14" r="2.2" fill="#A78BFA"/>' +
        "</svg>"
      );
    }
    if (universeId === "ursula") {
      return (
        '<svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M80 36L58 16Q80 -4 102 16Z" fill="rgba(139,92,246,0.18)" stroke="#2DD4BF" stroke-width="1.2"/>' +
          '<path d="M80 36L66 9M80 36L80 4M80 36L94 9M80 36L60 15M80 36L100 15" stroke="#CBD5E1" stroke-opacity="0.55" stroke-width="0.9"/>' +
          '<path class="crest-draw" pathLength="1" d="M4 28Q16 20 28 28T52 28M108 28Q120 20 132 28T156 28" stroke="#A78BFA" stroke-width="1.2"/>' +
          '<circle cx="80" cy="36" r="2.4" fill="#E2E8F0"/>' +
        "</svg>"
      );
    }
    if (universeId === "scar") {
      return (
        '<svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path class="crest-draw" pathLength="1" d="M10 36H150" stroke="#22C55E" stroke-width="1.2"/>' +
          '<path d="M80 36V20M80 24L70 16M80 22L91 15" stroke="#86EFAC" stroke-width="1.4" stroke-linecap="round"/>' +
          '<path d="M52 12Q66 4 80 6Q96 4 108 12Q94 17 80 16Q64 17 52 12Z" fill="rgba(34,197,94,0.22)" stroke="#22C55E" stroke-width="1.1"/>' +
          '<path d="M24 36L32 28L40 32L46 36M114 36L120 30L130 29L138 36" fill="rgba(22,101,52,0.4)" stroke="#4D7C0F" stroke-width="1"/>' +
          '<circle cx="128" cy="8" r="4" fill="rgba(217,249,157,0.35)" stroke="#D9F99D" stroke-width="0.8"/>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M62 28Q80 36 98 28L104 24Q114 22 118 16" stroke="#D4AF37" stroke-width="1.3"/>' +
        '<path d="M62 28Q56 22 48 24" stroke="#D4AF37" stroke-width="1.2"/>' +
        '<path d="M70 26Q80 16 90 26" fill="rgba(212,175,55,0.25)" stroke="#FBBF24" stroke-width="1"/>' +
        '<path d="M80 16C76 10 84 8 80 2" stroke="#F59E0B" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path class="crest-draw" pathLength="1" d="M4 20H36L42 14L48 20M156 20H124L118 14L112 20" stroke="#D4AF37" stroke-width="1" stroke-opacity="0.8"/>' +
      "</svg>"
    );
  };

  /* ── Esquinas ornamentales (se dibujan progresivamente al aparecer) ── */
  CS.getCardCornerSVG = function (universeId) {
    if (universeId === "malefica") {
      return (
        '<svg class="card-corner" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path pathLength="1" d="M3 53V22C3 11 11 3 22 3H53" stroke="#34D399" stroke-width="1.4"/>' +
          '<path pathLength="1" d="M10 44C14 30 22 20 38 11" stroke="#C9A84C" stroke-width="1.1"/>' +
          '<path class="corner-spike" d="M3 34l7-3-7-3zM3 46l6-3-6-2zM30 3l3 7 3-7zM43 3l2 6 3-6zM20 28l6-1-3-5z" fill="#34D399"/>' +
        "</svg>"
      );
    }
    if (universeId === "ursula") {
      return (
        '<svg class="card-corner" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path pathLength="1" d="M4 53C4 27 14 8 40 5C48 4 53 8 51 14C49 19 43 18 43 14" stroke="#2DD4BF" stroke-width="1.5" stroke-linecap="round"/>' +
          '<circle cx="12" cy="30" r="1.8" fill="#A78BFA"/><circle cx="18" cy="19" r="1.6" fill="#A78BFA"/><circle cx="27" cy="12" r="1.4" fill="#A78BFA"/>' +
          '<circle cx="9" cy="9" r="3" fill="#E2E8F0" fill-opacity="0.85"/>' +
        "</svg>"
      );
    }
    if (universeId === "scar") {
      return (
        '<svg class="card-corner" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path pathLength="1" d="M3 53V9Q3 3 9 3H53" stroke="#86EFAC" stroke-width="1.5"/>' +
          '<path pathLength="1" d="M3 20C10 22 12 28 20 30C24 31 26 36 25 42M20 3C22 10 28 12 30 20C31 24 36 26 42 25" stroke="#B49446" stroke-width="1"/>' +
          '<path d="M9 9l4 4-4 4-4-4z" fill="#86EFAC" fill-opacity="0.85"/>' +
        "</svg>"
      );
    }
    return (
      '<svg class="card-corner" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path pathLength="1" d="M3 53V18C3 9 9 3 18 3H53" stroke="#D4AF37" stroke-width="1.4"/>' +
        '<path pathLength="1" d="M3 42C12 42 14 33 22 30S34 22 42 3" stroke="#BE123C" stroke-width="1.1" stroke-opacity="0.8"/>' +
        '<path d="M14 9L20 15L14 21L8 15Z" fill="rgba(212,175,55,0.25)" stroke="#F59E0B" stroke-width="1"/>' +
      "</svg>"
    );
  };

  CS.getGalleryArtworkSVG = function (item) {
    var palettes = {
      malefica: { bg1: "#081C13", bg2: "#1F0D38", accent: "#34D399", sec: "#C9A84C" },
      ursula: { bg1: "#070B28", bg2: "#2E1065", accent: "#2DD4BF", sec: "#CBD5E1" },
      scar: { bg1: "#061409", bg2: "#164E28", accent: "#86EFAC", sec: "#B49446" },
      jafar: { bg1: "#180612", bg2: "#4C0519", accent: "#FBBF24", sec: "#D4AF37" },
    };
    var p = palettes[item.universo] || palettes.jafar;
    return (
      '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="grad-' + item.id + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="' + p.bg1 + '"/><stop offset="100%" stop-color="' + p.bg2 + '"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#grad-' + item.id + ')"/>' +
        '<circle cx="200" cy="135" r="78" fill="none" stroke="' + p.accent + '" stroke-opacity="0.35" stroke-width="1.4"/>' +
        '<circle cx="200" cy="135" r="52" fill="none" stroke="' + p.sec + '" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="4 4"/>' +
        '<path d="M200 72L222 135L200 198L178 135Z" fill="' + p.accent + '" fill-opacity="0.16" stroke="' + p.sec + '" stroke-width="1.2"/>' +
        '<circle cx="200" cy="135" r="8" fill="' + p.sec + '"/>' +
        '<text x="200" y="262" text-anchor="middle" font-family="Cinzel, serif" font-size="11" letter-spacing="3" fill="' + p.sec + '" fill-opacity="0.7">FOTOGRAFÍA DE MUESTRA</text>' +
      "</svg>"
    );
  };
})(window.CS = window.CS || {});
