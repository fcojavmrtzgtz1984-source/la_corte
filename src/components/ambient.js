/**
 * LA CORTE DE LAS SOMBRAS — AMBIENTACIONES CINEMATOGRÁFICAS POR CAPAS
 * =====================================================================
 * Cada reino construye su atmósfera en 5 planos independientes dentro de
 * #ambient (tamaño de ventana, pointer-events: none):
 *   1. Capa base + textura mineral/orgánica
 *   2. Plano lejano (arquitectura, bosque, arrecife, sabana)
 *   3. Iluminación volumétrica (haces de luz nocturna / submarina / palaciega)
 *   4. Niebla / corrientes / humo mágico en múltiples planos
 *   5. Plano cercano (vegetación, tentáculos, acacias, columnas)
 */
(function (CS) {
  function organicFogSVG(id, colorA, colorB) {
    return (
      '<svg viewBox="0 0 1600 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<radialGradient id="' + id + '-1" cx="30%" cy="55%" r="45%"><stop offset="0" stop-color="' + colorA + '" stop-opacity="0.34"/><stop offset="0.55" stop-color="' + colorB + '" stop-opacity="0.12"/><stop offset="1" stop-color="' + colorB + '" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="' + id + '-2" cx="72%" cy="48%" r="42%"><stop offset="0" stop-color="' + colorB + '" stop-opacity="0.28"/><stop offset="0.6" stop-color="' + colorA + '" stop-opacity="0.1"/><stop offset="1" stop-color="' + colorA + '" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<path d="M-100 420 Q160 240 420 310 T960 270 T1520 330 L1700 500 L-100 500 Z" fill="url(#' + id + '-1)"/>' +
        '<path d="M-80 460 Q280 290 620 360 T1240 280 T1680 350 L1700 500 L-80 500 Z" fill="url(#' + id + '-2)"/>' +
      "</svg>"
    );
  }

  /* ── Reino I: Maléfica / El Reino de las Espinas (Bosque encantado profundo) ── */
  function forestFarSVG() {
    return (
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        // Siluetas lejanas de árboles antiguos y arcos naturales
        '<path d="M0 900V240Q55 210 75 120Q92 210 130 270V900Z" fill="#06140D" opacity="0.72"/>' +
        '<path d="M180 900V310Q220 260 232 180Q244 250 285 320V900Z" fill="#05110B" opacity="0.55"/>' +
        '<path d="M1160 900V280Q1198 220 1212 140Q1228 225 1270 300V900Z" fill="#05110B" opacity="0.58"/>' +
        '<path d="M1310 900V220Q1355 180 1380 95Q1400 185 1440 240V900Z" fill="#06140D" opacity="0.76"/>' +
        // Bóveda superior de ramas entrelazadas
        '<path d="M-20 80C180 150 310 40 490 95C340 120 210 190 -20 165Z" fill="#040D08" opacity="0.78"/>' +
        '<path d="M1460 70C1260 145 1120 35 940 90C1090 115 1230 185 1460 155Z" fill="#040D08" opacity="0.78"/>' +
        // Raíces y suelo musgoso lejano
        '<path d="M0 820Q240 760 480 810T980 795T1440 820V900H0Z" fill="#030A06" opacity="0.85"/>' +
      "</svg>"
    );
  }

  function thornVine(side) {
    var gid = "thorn-grad-" + side;
    var spikes = [
      [52, 812, 0.9], [26, 700, 1.1], [68, 610, 1.3], [40, 500, 1.5],
      [78, 420, 1.7], [30, 330, 1.9], [62, 240, 2.1], [44, 140, 2.3], [84, 60, 2.5],
    ].map(function (s) {
      return '<path class="thorn-spike" style="animation-delay:' + s[2] + 's" d="M' + s[0] + " " + s[1] + 'l18-8-18-6z" fill="#34D399"/>';
    }).join("");

    return (
      '<div class="amb-thorns amb-thorns--' + side + '">' +
        '<svg viewBox="0 0 220 900" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><linearGradient id="' + gid + '" x1="0" y1="1" x2="0" y2="0">' +
            '<stop offset="0" stop-color="#10B981" stop-opacity="0.85"/><stop offset="0.55" stop-color="#065F46" stop-opacity="0.7"/><stop offset="1" stop-color="#C9A84C" stop-opacity="0.5"/>' +
          "</linearGradient></defs>" +
          // Tronco y raíces cercanas
          '<path d="M-10 900V0H42Q26 240 58 470Q20 680 72 900Z" fill="#030805" opacity="0.88"/>' +
          '<path class="thorn-path" pathLength="1" d="M24 900C96 800 -6 700 64 600S126 420 44 320S14 140 94 0" stroke="url(#' + gid + ')" stroke-width="3.6"/>' +
          '<path class="thorn-path thorn-path--b" pathLength="1" d="M64 600C108 560 144 560 172 518M44 320C76 298 118 308 152 268M50 760C86 738 118 748 144 716" stroke="url(#' + gid + ')" stroke-width="2"/>' +
          // Hojas y helechos en la base
          '<path d="M0 900C30 835 84 820 126 858C80 864 46 878 24 900Z" fill="#0A2618" opacity="0.9"/>' +
          '<path d="M18 900C58 848 116 848 164 882C116 880 78 888 52 900Z" fill="#0E3823" opacity="0.75"/>' +
          spikes +
        "</svg>" +
      "</div>"
    );
  }

  function raven(cls) {
    return (
      '<svg class="amb-raven ' + cls + '" viewBox="0 0 60 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M0 10C10 2 20 4 28 12C36 4 46 2 60 10C46 12 38 16 30 22C22 16 14 12 0 10Z" fill="#040C08"/>' +
      "</svg>"
    );
  }

  /* ── Reino II: Úrsula / El Abismo de los Deseos ── */
  function abyssFarSVG() {
    return (
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        // Ruinas abisales y arcos sumergidos lejanos
        '<path d="M80 900V430Q80 310 190 270Q300 310 300 430V900H240V460Q240 370 190 345Q140 370 140 460V900Z" fill="#070B28" opacity="0.65"/>' +
        '<path d="M1140 900V450Q1140 330 1250 290Q1360 330 1360 450V900H1300V470Q1300 385 1250 360Q1200 385 1200 470V900Z" fill="#070B28" opacity="0.65"/>' +
        // Corales y algas orgánicas en los flancos
        '<path d="M0 900C26 760 16 640 52 540C38 660 66 760 88 900Z" fill="#131942" opacity="0.7"/>' +
        '<path d="M1440 900C1414 750 1422 630 1384 520C1402 650 1372 760 1352 900Z" fill="#131942" opacity="0.7"/>' +
        '<path d="M0 840Q360 780 720 835T1440 820V900H0Z" fill="#020410" opacity="0.88"/>' +
      "</svg>"
    );
  }

  function tentacle(side) {
    return (
      '<svg class="amb-tentacle amb-tentacle--' + side + '" viewBox="0 0 260 620" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="tent-' + side + '" x1="0" y1="1" x2="0" y2="0">' +
          '<stop offset="0" stop-color="#1E0B4B"/><stop offset="0.65" stop-color="#4C1D95" stop-opacity="0.85"/><stop offset="1" stop-color="#2DD4BF" stop-opacity="0.5"/>' +
        "</linearGradient></defs>" +
        '<path d="M30 620C30 500 120 440 96 340C72 240 170 200 190 130C204 84 176 58 150 72C170 92 158 140 132 178C86 246 20 300 50 410C68 480 6 530 0 620Z" fill="url(#tent-' + side + ')" stroke="#2DD4BF" stroke-opacity="0.35"/>' +
        '<g fill="#C4B5FD" fill-opacity="0.45">' +
          '<circle cx="66" cy="520" r="6"/><circle cx="74" cy="460" r="5.5"/><circle cx="84" cy="400" r="5"/>' +
          '<circle cx="100" cy="300" r="4.5"/><circle cx="126" cy="240" r="4"/><circle cx="150" cy="190" r="3.4"/><circle cx="168" cy="140" r="2.8"/>' +
        "</g>" +
      "</svg>"
    );
  }

  /* ── Reino III: Scar / El Reino de las Sombras (Sabana Nocturna Verde) ── */
  function savanna() {
    return (
      '<svg class="amb-savanna-svg" viewBox="0 0 1440 440" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M0 270L140 185L250 225L380 130L520 215L640 160L780 235L900 150L1040 225L1180 140L1320 200L1440 160V440H0Z" fill="#0B2212" opacity="0.88"/>' +
        '<path d="M0 330L120 275L220 295L300 245L360 255L420 305L560 285L700 315L860 275L980 305L1100 255L1200 245L1260 295L1440 275V440H0Z" fill="#08170C"/>' +
        '<g fill="#061208">' +
          '<path d="M330 256V214M330 222L316 210M330 220L346 208"/><path d="M296 208Q330 194 366 208Q330 216 296 208Z"/>' +
          '<path d="M1120 256V218M1120 226L1108 214M1120 224L1134 212"/><path d="M1090 212Q1120 200 1152 212Q1120 220 1090 212Z"/>' +
        "</g>" +
        '<path d="M0 370Q200 348 380 364T760 358T1140 364T1440 356V440H0Z" fill="#040A05"/>' +
        '<g class="amb-acacia">' +
          '<path d="M150 372V254M150 294L100 244M150 280L206 230M150 304L120 280" stroke="#030804" stroke-width="7" stroke-linecap="round"/>' +
          '<path class="amb-canopy" d="M40 244Q90 210 150 218Q220 208 270 240Q230 258 150 254Q80 260 40 244Z" fill="#030804"/>' +
        "</g>" +
        '<g class="amb-acacia">' +
          '<path d="M1290 368V274M1290 304L1252 266M1290 294L1330 256" stroke="#030804" stroke-width="6" stroke-linecap="round"/>' +
          '<path class="amb-canopy" d="M1200 266Q1240 240 1290 246Q1350 238 1390 262Q1350 278 1290 274Q1236 280 1200 266Z" fill="#030804"/>' +
        "</g>" +
        '<g class="amb-eyes amb-eyes--a" fill="#A3E635"><circle cx="520" cy="346" r="2.2"/><circle cx="530" cy="346" r="2.2"/></g>' +
        '<g class="amb-eyes amb-eyes--b" fill="#86EFAC"><circle cx="1010" cy="342" r="2"/><circle cx="1019" cy="342" r="2"/></g>' +
      "</svg>"
    );
  }

  /* ── Reino IV: Jafar / El Deseo Prohibido (Palacio persa monumental) ── */
  function persianArchStageSVG() {
    return (
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        // Columnas monumentales laterales con capiteles dorados
        '<rect x="0" y="0" width="96" height="900" fill="#0B0307" fill-opacity="0.88"/>' +
        '<rect x="96" y="0" width="12" height="900" fill="#D4AF37" fill-opacity="0.16"/>' +
        '<rect x="1344" y="0" width="96" height="900" fill="#0B0307" fill-opacity="0.88"/>' +
        '<rect x="1332" y="0" width="12" height="900" fill="#D4AF37" fill-opacity="0.16"/>' +
        // Arcos apuntados persas de gran escala en el plano medio
        '<path d="M108 900V290Q108 135 280 75Q452 135 452 290V900H412V310Q412 180 280 128Q148 180 148 310V900Z" fill="#0D0308" fill-opacity="0.72" stroke="#D4AF37" stroke-opacity="0.3"/>' +
        '<path d="M988 900V290Q988 135 1160 75Q1332 135 1332 290V900H1292V310Q1292 180 1160 128Q1028 180 1028 310V900Z" fill="#0D0308" fill-opacity="0.72" stroke="#D4AF37" stroke-opacity="0.3"/>' +
        // Gran arco central elevado
        '<path d="M440 240Q720 -20 1000 240" stroke="#D4AF37" stroke-opacity="0.32" stroke-width="2"/>' +
        '<path d="M475 275Q720 30 965 275" stroke="#F59E0B" stroke-opacity="0.18" stroke-width="1.2" stroke-dasharray="6 6"/>' +
        // Balaustrada y zócalo inferior tallado
        '<rect x="0" y="790" width="1440" height="110" fill="#080205" fill-opacity="0.82"/>' +
        '<line x1="0" y1="790" x2="1440" y2="790" stroke="#D4AF37" stroke-opacity="0.28"/>' +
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
      '<svg class="amb-palace-svg" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        // Columnata lateral monumental
        '<path d="M0 420V60H76V420ZM1364 420V60H1440V420Z" fill="#070205" stroke="#D4AF37" stroke-opacity="0.22"/>' +
        '<path d="M0 420V280H90V230Q90 190 130 170Q160 140 160 110Q160 140 190 170Q230 190 230 230V280H330V210L345 170L360 210V280H520V260Q520 200 600 170Q660 140 720 80Q780 140 840 170Q920 200 920 260V280H1080V210L1095 170L1110 210V280H1210V230Q1210 190 1250 170Q1280 140 1280 110Q1280 140 1310 170Q1350 190 1350 230V280H1440V420Z" fill="#0A0307" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="1.2"/>' +
        '<path d="M670 420V324Q670 290 720 272Q770 290 770 324V420Z" fill="#F59E0B" fill-opacity="0.14"/>' +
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

  /* ── Vestíbulo / El Gran Salón (Mármol negro y oro champaña) ── */
  function hallColumnsSVG() {
    return (
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        // Pilastras laterales de mármol oscuro con filetes oro champaña
        '<rect x="0" y="0" width="84" height="900" fill="#07060A" opacity="0.72"/>' +
        '<line x1="84" y1="0" x2="84" y2="900" stroke="#D4AF37" stroke-opacity="0.22"/>' +
        '<rect x="1356" y="0" width="84" height="900" fill="#07060A" opacity="0.72"/>' +
        '<line x1="1356" y1="0" x2="1356" y2="900" stroke="#D4AF37" stroke-opacity="0.22"/>' +
        // Arcos arquitectónicos superiores
        '<path d="M84 180Q720 -20 1356 180" stroke="#D4AF37" stroke-opacity="0.16" stroke-width="1.4"/>' +
        '<path d="M120 220Q720 30 1320 220" stroke="#FDE68A" stroke-opacity="0.09" stroke-width="1"/>' +
      "</svg>"
    );
  }

  var SCENES = {
    portada: function () {
      return (
        '<div class="amb amb-portada">' +
          '<div class="amb-texture"></div>' +
          '<div class="amb-stars"></div>' +
          '<div class="amb-plane amb-plane--far">' + hallColumnsSVG() + "</div>" +
          '<div class="amb-glow amb-glow--p1"></div><div class="amb-glow amb-glow--p2"></div>' +
          '<div class="amb-glow amb-glow--p3"></div><div class="amb-glow amb-glow--p4"></div>' +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    malefica: function () {
      return (
        '<div class="amb amb-malefica">' +
          '<div class="amb-texture"></div>' +
          '<div class="amb-plane amb-plane--far">' + forestFarSVG() + "</div>" +
          '<div class="amb-rays amb-rays--emerald">' +
            '<span class="amb-ray" style="--r:15deg;left:12%"></span>' +
            '<span class="amb-ray" style="--r:7deg;left:38%;animation-delay:-4s"></span>' +
            '<span class="amb-ray" style="--r:-8deg;left:64%;animation-delay:-7s"></span>' +
            '<span class="amb-ray" style="--r:-16deg;left:84%;animation-delay:-2s"></span>' +
          "</div>" +
          '<div class="amb-glow amb-glow--violet"></div><div class="amb-glow amb-glow--emerald"></div>' +
          '<div class="amb-fog amb-fog--1">' + organicFogSVG("mal-a", "#10B981", "#064E3B") + "</div>" +
          '<div class="amb-fog amb-fog--2">' + organicFogSVG("mal-b", "#34D399", "#3B185F") + "</div>" +
          '<div class="amb-fog amb-fog--3">' + organicFogSVG("mal-c", "#14532D", "#065F46") + "</div>" +
          raven("amb-raven--1") + raven("amb-raven--2") + raven("amb-raven--3") +
          thornVine("left") + thornVine("right") +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    ursula: function () {
      return (
        '<div class="amb amb-ursula">' +
          '<div class="amb-texture"></div>' +
          '<div class="amb-plane amb-plane--far">' + abyssFarSVG() + "</div>" +
          '<div class="amb-rays">' +
            '<span class="amb-ray" style="--r:16deg;left:6%"></span>' +
            '<span class="amb-ray" style="--r:8deg;left:24%;animation-delay:-3s"></span>' +
            '<span class="amb-ray" style="--r:-4deg;left:46%;animation-delay:-6s"></span>' +
            '<span class="amb-ray" style="--r:-10deg;left:66%;animation-delay:-2s"></span>' +
            '<span class="amb-ray" style="--r:-18deg;left:84%;animation-delay:-8s"></span>' +
          "</div>" +
          '<div class="amb-fog amb-fog--1">' + organicFogSVG("urs-a", "#2DD4BF", "#4C1D95") + "</div>" +
          '<div class="amb-fog amb-fog--2">' + organicFogSVG("urs-b", "#7C3AED", "#0F766E") + "</div>" +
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
          '<div class="amb-texture"></div>' +
          '<div class="amb-stars amb-stars--green"></div>' +
          '<div class="amb-moon"></div>' +
          '<div class="amb-moonbeam"></div>' +
          '<div class="amb-savanna">' + savanna() + "</div>" +
          '<div class="amb-fog amb-fog--1">' + organicFogSVG("scr-a", "#22C55E", "#14532D") + "</div>" +
          '<div class="amb-fog amb-fog--2">' + organicFogSVG("scr-b", "#4D7C0F", "#166534") + "</div>" +
          '<div class="amb-vignette"></div>' +
        "</div>"
      );
    },
    jafar: function () {
      return (
        '<div class="amb amb-jafar">' +
          '<div class="amb-texture"></div>' +
          '<div class="amb-plane amb-plane--far">' + persianArchStageSVG() + "</div>" +
          rosette() +
          '<div class="amb-rays amb-rays--amber">' +
            '<span class="amb-ray" style="--r:12deg;left:18%"></span>' +
            '<span class="amb-ray" style="--r:-6deg;left:52%;animation-delay:-5s"></span>' +
            '<span class="amb-ray" style="--r:-14deg;left:78%;animation-delay:-3s"></span>' +
          "</div>" +
          '<div class="amb-glow amb-glow--amber"></div>' +
          '<div class="amb-fog amb-fog--1">' + organicFogSVG("jaf-a", "#D4AF37", "#7F1D1D") + "</div>" +
          '<div class="amb-fog amb-fog--2">' + organicFogSVG("jaf-b", "#F59E0B", "#4C0519") + "</div>" +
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
