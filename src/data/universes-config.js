/**
 * LA CORTE DE LAS SOMBRAS — CONFIGURACIÓN DE LOS CUATRO UNIVERSOS
 * ================================================================
 * Identidad, textos temáticos, etiquetas de tarjetas y partículas
 * de cada reino. Los datos del evento viven en event-config.js.
 *
 * `referenciaInterna` es solo dirección artística: nunca se muestra.
 * `selloReservado` queda guardado para el futuro sistema de sellos.
 */
(function (CS) {
  CS.UNIVERSES = [
    {
      id: "malefica",
      orden: "I",
      titulo: "El Reino de las Espinas",
      nombreCorto: "Espinas",
      subtitulo: "Bosque Prohibido · Hechizo Esmeralda",
      referenciaInterna: "Maléfica",
      descripcion:
        "Un bosque encantado de ramas entrelazadas, niebla esmeralda y destellos arcanos bajo arcos góticos.",
      ambientacion: "Bosque gótico · Niebla verde · Espinas",
      intro:
        "Adéntrate en un bosque encantado donde la magia y el misterio dan forma a una experiencia única.",
      selloImagen: "./assets/sellos/malefica-icon.png",
      selloReservado: "./assets/sellos/malefica-icon.png",
      encabezadoImagen: "./assets/headers/malefica-hero.webp",
      encabezadoVideo: "./assets/headers/malefica.mp4",
      encabezadoFoco: "center 48%",
      particulas: {
        tipo: "espinas-luz",
        colores: ["#34D399", "#10B981", "#C9A84C", "#A78BFA"],
        cantidad: 34,
      },
      textos: {
        infoEyebrow: "Información del evento",
        infoTitulo: "Los Edictos del Bosque",
        countdownTitulo: "Hasta que el hechizo despierte",
        rsvpEyebrow: "Confirmación de asistencia",
        rsvpTitulo: "El Sello de Lealtad",
        rsvpTexto:
          "Antes de cruzar el bosque, cada invitado deja su sello. Confirma tu presencia y la Corte reservará tu lugar bajo los arcos.",
        rsvpBoton: "Sellar mi asistencia",
        galeriaEyebrow: "Galería",
        galeriaTitulo: "Espejos del Bosque Encantado",
        continuar: "Continúa el recorrido",
      },
      etiquetas: {
        invitacionFormal: "Edicto de la Corte",
        fechaHora: "La Hora del Hechizo",
        ceremoniaReligiosa: "Votos bajo los Arcos",
        recepcion: "El Gran Salón de Espinas",
        ubicacion: "El Sendero Prohibido",
        codigoVestimenta: "Atuendo del Bosque",
        itinerario: "Crónica del Encantamiento",
      },
    },
    {
      id: "ursula",
      orden: "II",
      titulo: "El Abismo de los Deseos",
      nombreCorto: "Abismo",
      subtitulo: "Palacio Submarino · Marea Violeta",
      referenciaInterna: "Úrsula",
      descripcion:
        "Profundidades abisales donde corrientes turquesa, perlas plateadas y ondas violetas custodian los secretos del mar.",
      ambientacion: "Palacio submarino · Burbujas · Tentáculos",
      intro:
        "Descubre un universo submarino donde cada detalle esconde un secreto y cada deseo tiene un significado.",
      selloImagen: "./assets/sellos/ursula-icon.png",
      selloReservado: "./assets/sellos/ursula-icon.png",
      encabezadoImagen: "./assets/headers/ursula-hero.webp",
      encabezadoVideo: "./assets/headers/Ursula.mp4",
      encabezadoFoco: "center 38%",
      particulas: {
        tipo: "burbujas-abismo",
        colores: ["#2DD4BF", "#A78BFA", "#E2E8F0", "#8B5CF6"],
        cantidad: 38,
      },
      textos: {
        infoEyebrow: "Información del evento",
        infoTitulo: "Tesoros de la Marea",
        countdownTitulo: "Hasta que suba la marea",
        rsvpEyebrow: "Confirmación de asistencia",
        rsvpTitulo: "El Contrato Mágico",
        rsvpTexto:
          "En el abismo, toda promesa se firma. Escribe tu nombre en este contrato encantado y tu lugar quedará sellado en el palacio de coral.",
        rsvpBoton: "Firmar el contrato",
        galeriaEyebrow: "Galería",
        galeriaTitulo: "Recuerdos Atrapados en las Profundidades",
        continuar: "Emerge hacia otro reino",
      },
      etiquetas: {
        invitacionFormal: "Mensaje en la Caracola",
        fechaHora: "La Marea Señalada",
        ceremoniaReligiosa: "Votos del Arrecife",
        recepcion: "El Palacio de Coral",
        ubicacion: "Corrientes hacia el Palacio",
        codigoVestimenta: "Galas de las Profundidades",
        itinerario: "Ritual de las Mareas",
      },
    },
    {
      id: "scar",
      orden: "III",
      titulo: "El Reino de las Sombras",
      nombreCorto: "Sombras",
      subtitulo: "Sabana Nocturna · Luna de Jade",
      referenciaInterna: "Scar",
      descripcion:
        "Una sabana africana de noche, bañada por luz lunar y niebla jade, entre acacias milenarias y piedra erosionada.",
      ambientacion: "Sabana nocturna · Luna · Acacias",
      intro:
        "En las profundidades de una sabana nocturna, bajo la mirada de la luna, comienza una celebración digna de un reino.",
      selloImagen: "./assets/sellos/scar-icon.png",
      selloReservado: "./assets/sellos/scar-icon.png",
      encabezadoImagen: "./assets/headers/scar-hero.webp",
      encabezadoVideo: "./assets/headers/Scar.mp4",
      encabezadoFoco: "center 35%",
      particulas: {
        tipo: "hojas-lunares",
        colores: ["#22C55E", "#84CC16", "#D9F99D", "#B49446"],
        cantidad: 30,
      },
      textos: {
        infoEyebrow: "Información del evento",
        infoTitulo: "Las Proclamas de la Luna",
        countdownTitulo: "Hasta que la luna corone la noche",
        rsvpEyebrow: "Confirmación de asistencia",
        rsvpTitulo: "Juramento ante la Luna",
        rsvpTexto:
          "Bajo la luna de jade, el reino espera a sus invitados. Graba tu nombre en la piedra y confirma que estarás presente.",
        rsvpBoton: "Jurar mi asistencia",
        galeriaEyebrow: "Galería",
        galeriaTitulo: "Memorias bajo las Acacias",
        continuar: "Sigue el sendero",
      },
      etiquetas: {
        invitacionFormal: "Proclama del Reino",
        fechaHora: "Bajo la Luna Llena",
        ceremoniaReligiosa: "Votos en la Roca Sagrada",
        recepcion: "El Banquete Nocturno",
        ubicacion: "Senderos de la Sabana",
        codigoVestimenta: "Vestiduras de la Noche",
        itinerario: "Crónica de la Luna",
      },
    },
    {
      id: "jafar",
      orden: "IV",
      titulo: "El Deseo Prohibido",
      nombreCorto: "Deseo",
      subtitulo: "Palacio Oriental · Oro y Carmesí",
      referenciaInterna: "Jafar",
      descripcion:
        "Arcos palaciegos, geometría sagrada y humo dorado que asciende entre destellos ámbar, carmesí y misterio arcano.",
      ambientacion: "Palacio oriental · Humo dorado · Lámparas",
      intro:
        "Entre palacios encantados y antiguos secretos, cada deseo abre las puertas a una experiencia extraordinaria.",
      selloImagen: "./assets/sellos/jafar-icon.png",
      selloReservado: "./assets/sellos/jafar-icon.png",
      encabezadoImagen: "./assets/headers/jafar-hero.webp",
      encabezadoVideo: "./assets/headers/jafar.mp4",
      encabezadoFoco: "center 42%",
      particulas: {
        tipo: "humo-dorado",
        colores: ["#D4AF37", "#F59E0B", "#FDE68A", "#E11D48"],
        cantidad: 36,
      },
      textos: {
        infoEyebrow: "Información del evento",
        infoTitulo: "Los Pergaminos del Palacio",
        countdownTitulo: "Hasta que la lámpara se encienda",
        rsvpEyebrow: "Confirmación de asistencia",
        rsvpTitulo: "El Contrato del Deseo",
        rsvpTexto:
          "Todo deseo exige un pacto. Firma este contrato dorado y las puertas del palacio se abrirán para ti la noche de la celebración.",
        rsvpBoton: "Sellar el pacto",
        galeriaEyebrow: "Galería",
        galeriaTitulo: "La Cámara de los Tesoros",
        continuar: "Abre otro portal",
      },
      etiquetas: {
        invitacionFormal: "Pergamino Real",
        fechaHora: "La Hora del Deseo",
        ceremoniaReligiosa: "Votos en el Santuario",
        recepcion: "El Banquete del Palacio",
        ubicacion: "El Mapa del Tesoro",
        codigoVestimenta: "Atavíos de la Corte",
        itinerario: "Crónica del Hechizo",
      },
    },
  ];

  CS.LOBBY_PARTICLES = {
    tipo: "portada",
    colores: ["#D4AF37", "#34D399", "#A78BFA", "#2DD4BF"],
    cantidad: 30,
  };

  CS.getUniverseById = function (id) {
    return CS.UNIVERSES.find(function (u) { return u.id === id; }) || CS.UNIVERSES[0];
  };

  CS.getUniverseIndex = function (id) {
    for (var i = 0; i < CS.UNIVERSES.length; i++) {
      if (CS.UNIVERSES[i].id === id) return i;
    }
    return 0;
  };
})(window.CS = window.CS || {});
