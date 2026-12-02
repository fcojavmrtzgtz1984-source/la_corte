/**
 * LA CORTE DE LAS SOMBRAS — CONFIGURACIÓN CENTRALIZADA DEL EVENTO
 * ================================================================
 * Único archivo de configuración para todos los datos del evento.
 * Los campos marcados como `null` están pendientes de confirmación
 * y se ocultan automáticamente hasta que se completen aquí.
 */
(function (CS) {
  CS.EVENT_CONFIG = {
    concepto: {
      titulo: "La Corte de las Sombras",
      subtitulo: "Cuatro Reinos · Una Noche Única",
      edicion: "CELEBRACIÓN DE 18 AÑOS",
      fraseBienvenida:
        "La Corte abre sus puertas para celebrar una noche única.",
      citaPortada:
        "Dieciocho años. Cuatro reinos. Una noche destinada a convertirse en leyenda.",
      explicacion:
        "Una invitación que se recorre como un palacio encantado: cuatro reinos, cada uno con su propia atmósfera, guardan los detalles de la gran noche de Valeria.",
      invitacionReinos: "La Corte abre sus puertas para celebrar una noche única",
      textoReinos:
        "Elige el reino que más te cautive. En cualquiera de ellos encontrarás la información de la celebración de 18 años de Valeria, la confirmación de asistencia y la galería de recuerdos.",
    },

    // Datos de la festejada (se mantiene la clave interna por compatibilidad)
    quinceanera: {
      nombreCompleto: "Valeria Danielle Baltazar Jacobo",
      nombreLineas: ["Valeria Danielle", "Baltazar Jacobo"],
      nombreCorto: "Valeria",
      iniciales: "V·B",
      edad: 18,
      // Nombres confirmados de los padres (padrinos siguen pendientes en null)
      madre: "Penelope Jacobo Peralta",
      padre: "Tony Hernández Tello",
      padres: "Penelope Jacobo Peralta & Tony Hernández Tello",
      padrinos: null,
    },

    // Datos de fecha/lugar en demostración hasta confirmación definitiva
    fechaObjetivo: {
      isoMexico: "2027-06-25T19:00:00-06:00",
      zonaHoraria: "America/Mexico_City",
      fechaLegible: "25 de Junio de 2027",
      diaSemana: "Viernes",
      horaLegible: "19:00 HRS",
    },

    tarjetas: {
      invitacionFormal: {
        id: "invitacion-formal",
        titulo: "Invitación Formal",
        subtitulo: "El Llamado de la Corte",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras porttitor metus justo, ut fringilla velit aliquet sit amet.",
        destacado: "Celebración de 18 años en honor a Valeria Danielle Baltazar Jacobo",
      },
      fechaHora: {
        id: "fecha-hora",
        titulo: "Fecha y Hora",
        subtitulo: "La Hora Señalada",
        fecha: "Viernes 25 de Junio de 2027",
        hora: "19:00 hrs — Recepción de Gala",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
      },
      ceremoniaReligiosa: {
        id: "ceremonia-religiosa",
        titulo: "Ceremonia",
        subtitulo: "Acto de Bienvenida",
        recinto: "Santuario de Santa María del Valle",
        hora: "18:00 hrs",
        direccion: "Lorem ipsum dolor sit amet, No. 404, Col. Nocturna",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
      },
      recepcion: {
        id: "recepcion",
        titulo: "Recepción",
        subtitulo: "Banquete del Reino",
        recinto: "Palacio Imperial de las Sombras",
        hora: "20:00 hrs",
        direccion: "Lorem ipsum dolor sit amet, Paseo Real 777",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.",
      },
      ubicacion: {
        id: "ubicacion",
        titulo: "Ubicación",
        subtitulo: "Coordenadas del Reino",
        ciudad: "Ciudad de México, México",
        referencia: "Zona Metropolitana · Acceso Privado con Valet",
        mapaUrl: "#ubicacion-demo",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris massa. Vestibulum lacinia arcu eget nulla.",
      },
      codigoVestimenta: {
        id: "codigo-vestimenta",
        titulo: "Código de Vestimenta",
        subtitulo: "Etiqueta de la Corte",
        etiqueta: "Gala Nocturna / Riguroso Formal",
        paletaSugerida: "Negro, Esmeralda, Violeta Profundo, Oro Antiguo, Plata",
        restriccion: "Se reserva el color blanco y marfil exclusivamente para Valeria.",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra.",
      },
      itinerario: {
        id: "itinerario",
        titulo: "Itinerario",
        subtitulo: "Crónica de la Velada",
        eventos: [
          { hora: "18:00", titulo: "Ceremonia de Apertura", detalle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { hora: "19:30", titulo: "Cóctel de Bienvenida", detalle: "Sed do eiusmod tempor incididunt ut labore et dolore." },
          { hora: "20:30", titulo: "Entrada de Valeria", detalle: "Ut enim ad minim veniam, quis nostrud exercitation." },
          { hora: "21:15", titulo: "Brindis de la Corte", detalle: "Duis aute irure dolor in reprehenderit in voluptate." },
          { hora: "22:00", titulo: "Banquete Real", detalle: "Excepteur sint occaecat cupidatat non proident." },
          { hora: "23:30", titulo: "Gran Baile Nocturno", detalle: "Sunt in culpa qui officia deserunt mollit anim id est." },
        ],
      },
      confirmacion: {
        id: "confirmacion",
        titulo: "Confirmación de Asistencia",
        subtitulo: "Sella tu Presencia",
        fechaLimite: "10 de Mayo de 2027",
        contenido:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Por favor confirma tu asistencia antes de la fecha límite.",
      },
    },

    rsvp: {
      modo: "demo",
      maxAsistentes: 6,
      endpointUrl: "",
      telefonoContacto: "+52 (55) 0000 0000",
      emailContacto: "cortesombras.demo@ejemplo.mx",
    },

    galeria: [
      {
        id: "gal-1",
        titulo: "Retrato en el Umbral",
        categoria: "Sesión Nocturna",
        proporcion: "tall",
        universo: "malefica",
        src: null,
        descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      {
        id: "gal-2",
        titulo: "Reflejos del Abismo",
        categoria: "Editorial",
        proporcion: "square",
        universo: "ursula",
        src: null,
        descripcion: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        id: "gal-3",
        titulo: "Bajo la Luna Esmeralda",
        categoria: "Exterior",
        proporcion: "wide",
        universo: "scar",
        src: null,
        descripcion: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
      },
      {
        id: "gal-4",
        titulo: "Destellos de Oro y Sombra",
        categoria: "Gala",
        proporcion: "square",
        universo: "jafar",
        src: null,
        descripcion: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
      },
      {
        id: "gal-5",
        titulo: "Corona de Espinas Doradas",
        categoria: "Detalle",
        proporcion: "tall",
        universo: "malefica",
        src: null,
        descripcion: "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
      },
      {
        id: "gal-6",
        titulo: "Palacio de Cristal Oscuro",
        categoria: "Arquitectura",
        proporcion: "wide",
        universo: "jafar",
        src: null,
        descripcion: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
      },
    ],
  };
})(window.CS = window.CS || {});
