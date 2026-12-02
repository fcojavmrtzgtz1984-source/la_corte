/**
 * LA CORTE DE LAS SOMBRAS — AMBIENTACIONES DE CADA REINO
 * ========================================================
 * Escenas decorativas que viven en #ambient: una capa fija del tamaño
 * de la ventana, fuera del contenido desplazable y sin eventos de puntero.
 * Solo se animan transform y opacity para no interferir con el scroll.
 */
(function (CS) {
  function thornVine(side) {
    var gid = "thorn-grad-" + side;
    var spikes = [
      [52, 812, 0.9], [26, 700, 1.1], [68, 610, 1.3], [40, 500, 1.5],
      [78, 420, 1.7], [30, 330, 1.9], [62, 240, 2.1], [44, 140, 2.3], [84, 60, 2.5],
    ].map(function (s) {
      return '<path class="thorn-spike" style="animation-delay:' + s[2] + 's" d="M' + s[0] + " " + s[1] + 'l16-7-16-6z" fill="#34D399"/>';
    }).join("");

    return (
      '<div class="amb-thorns amb-thorns--' + side + '">' +
        '<svg viewBox="0 0 160 900" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><linearGradient id="' + gid + '" x1="0" y1="1" x2="0" y2="0">' +
            '<stop offset="0" stop-color="#10B981" stop-opacity="0.9"/><stop offset="0.6" stop-color="#065F46" stop-opacity="0.7"/><stop offset="1" stop-color="#C9A84C" stop-opacity="0.55"/>' +
          "</linearGradient></defs>" +
          '<path class="thorn-path" pathLength="1" d="M20 900C90 800 -10 700 60 600S120 420 40 320S10 140 90 0" stroke="url(#' + gid + ')" stroke-width="4"/>' +
          '<path class="thorn-path thorn-path--b" pathLength="1" d="M60 600C100 560 130 560 150 520M40 320C70 300 110 310 140 270M48 760C80 740 110 750 130 720" stroke="url(#' + gid + ')" stroke-width="2"/>' +
          spikes +
        "</svg>" +
      "</div>"
    );
  }

  function raven(cls) {
    return (
      '<svg class="amb-raven ' + cls + '" viewBox="0 0 60 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M0 10C10 2 20 4 28 12C36 4 46 2 60 10C46 12 38 16 30 22C22 16 14 12 0 10Z" fill="#06120C"/>' +
      "</svg>"
    );
  }

  function tentacle(side) {
    return (
      '<svg class="amb-tentacle amb-tentacle--' + side + '" viewBox="0 0 260 620" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="tent-' + side + '" x1="0" y1="1" x2="0" y2="0">' +
          '<stop offset="0" stop-color="#2E1065"/><stop offset="0.7" stop-color="#5B21B6" stop-opacity="0.85"/><stop offset="1" stop-color="#2DD4BF" stop-opacity="0.5"/>' +
        "</linearGradient></defs>" +
        '<path d="M30 620C30 500 120 440 96 340C72 240 170 200 190 130C204 84 176 58 150 72C170 92 158 140 132 178C86 246 20 300 50 410C68 480 6 530 0 620Z" fill="url(#tent-' + side + ')" stroke="#2DD4BF" stroke-opacity="0.35"/>' +
        '<g fill="#C4B5FD" fill-opacity="0.45">' +
          '<circle cx="66" cy="520" r="6"/><circle cx="74" cy="460" r="5.5"/><circle cx="84" cy="400" r="5"/>' +
          '<circle cx="100" cy="300" r="4.5"/><circle cx="126" cy="240" r="4"/><circle cx="150" cy="190" r="3.4"/><circle cx="168" cy="140" r="2.8"/>' +
        "</g>" +
      "</svg>"
    );
  }

  function savanna() {
    return (
      '<svg class="amb-savanna-svg" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        // Montañas lejanas
        '<path d="M0 260L140 180L250 220L380 130L520 210L640 160L780 230L900 150L1040 220L1180 140L1320 200L1440 160V420H0Z" fill="#0E2615" opacity="0.85"/>' +
        // Acantilados medios
        '<path d="M0 320L120 270L220 290L300 240L360 250L420 300L560 280L700 310L860 270L980 300L1100 250L1200 240L1260 290L1440 270V420H0Z" fill="#0A1B0F"/>' +
        // Acacias lejanas
        '<g fill="#081509">' +
          '<path d="M330 252V214M330 222L316 210M330 220L346 208"/><path d="M296 208Q330 194 366 208Q330 216 296 208Z"/>' +
          '<path d="M1120 252V218M1120 226L1108 214M1120 224L1134 212"/><path d="M1090 212Q1120 200 1152 212Q1120 220 1090 212Z"/>' +
        "</g>" +
        '<path d="M330 252V214M1120 252V218" stroke="#081509" stroke-width="3"/>' +
        // Suelo frontal
        '<path d="M0 360Q200 340 380 356T760 350T1140 356T1440 348V420H0Z" fill="#050C07"/>' +
        // Acacia frontal grande (izquierda)
        '<g class="amb-acacia">' +
          '<path d="M150 362V250M150 290L100 240M150 276L206 226M150 300L120 276" stroke="#040A05" stroke-width="7" stroke-linecap="round"/>' +
          '<path class="amb-canopy" d="M40 240Q90 206 150 214Q220 204 270 236Q230 254 150 250Q80 256 40 240Z" fill="#040A05"/>' +
        "</g>" +
        // Acacia frontal (derecha)
        '<g class="amb-acacia">' +
          '<path d="M1290 358V270M1290 300L1252 262M1290 290L1330 252" stroke="#040A05" stroke-width="6" stroke-linecap="round"/>' +
          '<path class="amb-canopy" d="M1200 262Q1240 236 1290 242Q1350 234 1390 258Q1350 274 1290 270Q1236 276 1200 262Z" fill="#040A05"/>' +
        "</g>" +
        // Hierba nocturna
        '<g class="amb-grass" stroke="#0B2112" stroke-width="2" stroke-linecap="round">' +
          '<path d="M420 360l-6-26M432 360l4-30M444 360l-2-22M820 356l-5-24M832 356l5-28M846 356l-3-20M980 356l-6-22M992 356l3-26M600 358l-4-24M612 358l6-22"/>' +
        "</g>" +
        // Ojos en la penumbra (presencia abstracta)
        '<g class="amb-eyes amb-eyes--a" fill="#A3E635"><circle cx="520" cy="338" r="2.2"/><circle cx="530" cy="338" r="2.2"/></g>' +
        '<g class="amb-eyes amb-eyes--b" fill="#86EFAC"><circle cx="1010" cy="334" r="2"/><circle cx="1019" cy="334" r="2"/></g>' +
      "</svg>"
    );
  }

  function lamp(cls) {
    return (
      '<div class="amb-lamp ' + cls + '">' +
        '<svg viewBox="0 0 60 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M30 0V70" stroke="#6B4E16" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<path d="M30 70L44 92Q48 110 30 122Q12 110 16 92Z" fill="#2A0E10" stroke="#D4AF37" stroke-width="1.2"/>' +
          '<path d="M22 96H38M20 106H40" stroke="#D4AF37" stroke-opacity="0.6"/>' +
          '<path d="M30 122V134" stroke="#D4AF37"/>' +
        "</svg>" +
        '<span class="amb-lamp__glow"></span>' +
      "</div>"
    );
  }

  function palace() {
    return (
      '<svg class="amb-palace-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M0 360V250H90V200Q90 160 130 140Q160 110 160 80Q160 110 190 140Q230 160 230 200V250H330V180L345 140L360 180V250H520V230Q520 170 600 140Q660 110 720 50Q780 110 840 140Q920 170 920 230V250H1080V180L1095 140L1110 180V250H1210V200Q1210 160 1250 140Q1280 110 1280 80Q1280 110 1310 140Q1350 160 1350 200V250H1440V360Z" fill="#0A0307" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="1.2"/>' +
        '<g fill="none" stroke="#D4AF37" stroke-opacity="0.4">' +
          '<path d="M660 360V290Q660 250 720 230Q780 250 780 290V360"/>' +
          '<path d="M130 360V300Q130 280 160 270Q190 280 190 300V360M1250 360V300Q1250 280 1280 270Q1310 280 1310 300V360"/>' +
        "</g>" +
        '<path d="M670 360V294Q670 260 720 242Q770 260 770 294V360Z" fill="#F59E0B" fill-opacity="0.12"/>' +
      "</svg>"
    );
  }

  function rosette() {
    return (
      '<svg class="amb-rosette" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<g stroke="#D4AF37" stroke-width="1">' +
          '<rect x="100" y="100" width="200" height="200"/>' +
          '<rect x="100" y="100" width="200" height="200" transform="rotate(45 200 200)"/>' +
          '<circle cx="200" cy="200" r="142"/><circle cx="200" cy="200" r="96"/><circle cx="200" cy="200" r="190" stroke-dasharray="2 8"/>' +
          '<rect x="140" y="140" width="120" height="120" transform="rotate(22.5 200 200)"/>' +
          '<rect x="140" y="140" width="120" height="120" transform="rotate(67.5 200 200)"/>' +
        "</g>" +
      "</svg>"
    );
  }

  var SCENES = {
    portada: function () {
      return (
        '<div class="amb amb-portada">' +
          '<div class="amb-stars"></div>' +
          '<div class="amb-glow amb-glow--p1"></div><div class="amb-glow amb-glow--p2"></div>' +
          '<div class="amb-glow amb-glow--p3"></div><div class="amb-glow amb-glow--p4"></div>' +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    malefica: function () {
      return (
        '<div class="amb amb-malefica">' +
          '<div class="amb-glow amb-glow--violet"></div><div class="amb-glow amb-glow--emerald"></div>' +
          '<div class="amb-mist amb-mist--1"></div><div class="amb-mist amb-mist--2"></div>' +
          raven("amb-raven--1") + raven("amb-raven--2") + raven("amb-raven--3") +
          thornVine("left") + thornVine("right") +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    ursula: function () {
      return (
        '<div class="amb amb-ursula">' +
          '<div class="amb-rays">' +
            '<span class="amb-ray" style="--r:16deg;left:6%"></span>' +
            '<span class="amb-ray" style="--r:8deg;left:24%;animation-delay:-3s"></span>' +
            '<span class="amb-ray" style="--r:-4deg;left:46%;animation-delay:-6s"></span>' +
            '<span class="amb-ray" style="--r:-10deg;left:66%;animation-delay:-2s"></span>' +
            '<span class="amb-ray" style="--r:-18deg;left:84%;animation-delay:-8s"></span>' +
          "</div>" +
          '<div class="amb-waves"></div>' +
          '<div class="amb-glow amb-glow--abyss"></div>' +
          '<span class="amb-pearl" style="left:18%;top:34%"></span>' +
          '<span class="amb-pearl" style="left:78%;top:24%;animation-delay:-4s"></span>' +
          '<span class="amb-pearl" style="left:62%;top:62%;animation-delay:-7s"></span>' +
          tentacle("left") + tentacle("right") +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    scar: function () {
      return (
        '<div class="amb amb-scar">' +
          '<div class="amb-stars amb-stars--green"></div>' +
          '<div class="amb-moon"></div>' +
          '<div class="amb-moonbeam"></div>' +
          '<div class="amb-savanna">' + savanna() + "</div>" +
          '<div class="amb-mist amb-mist--jade"></div>' +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    jafar: function () {
      return (
        '<div class="amb amb-jafar">' +
          rosette() +
          '<div class="amb-glow amb-glow--amber"></div>' +
          '<span class="amb-smoke" style="left:8%"></span>' +
          '<span class="amb-smoke" style="left:38%;animation-delay:-6s"></span>' +
          '<span class="amb-smoke" style="left:64%;animation-delay:-11s"></span>' +
          '<span class="amb-smoke" style="left:84%;animation-delay:-3s"></span>' +
          '<div class="amb-lamps">' + lamp("amb-lamp--1") + lamp("amb-lamp--2") + lamp("amb-lamp--3") + lamp("amb-lamp--4") + "</div>" +
          '<div class="amb-palace">' + palace() + "</div>" +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
  };

  CS.mountAmbient = function (realm) {
    var el = document.getElementById("ambient");
    if (!el) return;
    var scene = SCENES[realm] || SCENES.portada;
    el.innerHTML = scene();
  };

  CS.mountHeroVideo = function (video, heroSection) {
    if (!video) return function () {};
    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isMobile = window.matchMedia("(max-width: 768px)").matches;
    var saveData = navigator.connection && navigator.connection.saveData;

    if (reduce || (isMobile && saveData)) {
      video.pause();
      return function () {};
    }

    if (isMobile) {
      video.preload = "metadata";
    }

    function tryPlay() {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }

    tryPlay();

    // En móvil pausamos el video al salir del héroe para liberar GPU y mejorar el scroll
    var io = null;
    if (isMobile && heroSection && "IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        var visible = entries[0] && entries[0].isIntersecting;
        if (visible) tryPlay();
        else video.pause();
      }, { threshold: 0.05 });
      io.observe(heroSection);
    }

    return function () {
      if (io) io.disconnect();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  };
})(window.CS = window.CS || {});
