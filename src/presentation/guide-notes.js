/**
 * LA CORTE DE LAS SOMBRAS — GUÍA DE PRESENTACIÓN COMERCIAL
 * ==========================================================
 * Textos explicativos TEMPORALES para la maqueta de presentación.
 * Están separados de los datos del evento (event-config.js).
 *
 * Para entregar la invitación definitiva al cliente:
 *   - Cambia `enabled` a false, o
 *   - Abre la invitación con ?entrega en la URL (index.html?entrega)
 * Así desaparecen todas las notas, la tarjeta de pasos y el botón "Guía".
 */
(function (CS) {
  CS.PRESENTATION = {
    enabled: true,
    parametroEntrega: "entrega",
    storageKey: "corte_sombras_guia_visible",
    etiqueta: "Guía de la invitación",

    pasosVestibulo: [
      {
        numero: "I",
        titulo: "Elige un reino",
        texto: "Cada reino es una ambientación distinta de la misma invitación.",
      },
      {
        numero: "II",
        titulo: "Descubre los detalles",
        texto: "Fecha, ceremonia, recepción, vestimenta e itinerario en tarjetas temáticas.",
      },
      {
        numero: "III",
        titulo: "Confirma y recuerda",
        texto: "El invitado confirma su asistencia y consulta la galería de fotografías.",
      },
    ],

    coachDock: "Usa esta barra para viajar entre los cuatro reinos o volver al vestíbulo, desde cualquier punto.",

    // Notas generales (aplican a los cuatro reinos)
    notas: {
      portales: "Cada tarjeta abre un reino. Todos contienen la misma información, presentada con una ambientación diferente.",
      hero: "Esta es la entrada al reino. Debajo encontrarás toda la información de la celebración con la ambientación de este universo.",
      countdown: "Este contador muestra cuánto falta para la celebración y se actualiza cada segundo.",
      invitacionFormal: "Aquí se presenta el mensaje principal de la celebración y a quienes invitan.",
      fechaHora: "Permite conocer el día y el horario de la celebración.",
      ceremoniaReligiosa: "Aquí podrás consultar los detalles de la ceremonia religiosa.",
      recepcion: "Contiene la información del lugar donde se celebrará la fiesta.",
      ubicacion: "Aquí encontrarás la ubicación de la recepción y cómo llegar.",
      codigoVestimenta: "Presenta las recomendaciones de vestimenta para los invitados.",
      itinerario: "Permite conocer las actividades programadas durante la velada.",
      rsvp: "Este apartado permite confirmar la asistencia: nombre, número de personas y un mensaje opcional.",
      galeria: "En esta sección se mostrarán las fotografías del evento. Toca cualquier imagen para ampliarla.",
      continuar: "Desde aquí puedes visitar otro reino sin regresar a la portada.",
    },

    // Notas con metáforas propias de cada reino (sustituyen a las generales)
    notasPorReino: {
      malefica: {
        hero: "Bienvenido al primer reino. El bosque encantado acompaña la misma información que encontrarás en los otros tres universos.",
        rsvp: "El sello de lealtad: aquí cada invitado confirma su asistencia con su nombre y el número de acompañantes.",
        galeria: "Los espejos del bosque reúnen los recuerdos fotográficos del evento. Toca una imagen para ampliarla.",
      },
      ursula: {
        hero: "Un palacio submarino: la información del evento se presenta en marcos inspirados en conchas y elementos marinos.",
        invitacionFormal: "Como un mensaje guardado en una caracola, aquí se presenta la invitación principal.",
        rsvp: "Este contrato mágico permite confirmar la asistencia: el invitado escribe su nombre, elige cuántas personas asistirán y lo firma con un toque.",
        galeria: "Recuerdos atrapados en las profundidades: aquí se mostrarán las fotografías del evento.",
      },
      scar: {
        hero: "Una sabana nocturna bajo la luna: los paneles se integran entre acacias, rocas y niebla verde.",
        ubicacion: "Los senderos de la sabana: aquí encontrarás la ubicación de la recepción.",
        rsvp: "Un juramento grabado en piedra: este apartado permite confirmar la asistencia.",
        galeria: "Memorias bajo las acacias: en esta sección se mostrarán las fotografías del evento.",
      },
      jafar: {
        hero: "Un palacio de oro y hechicería: cada tarjeta es un pergamino con la información de la celebración.",
        invitacionFormal: "Como un pergamino real, aquí se presenta el mensaje principal de la celebración.",
        ubicacion: "El mapa del tesoro: aquí encontrarás la ubicación de la recepción.",
        rsvp: "Un contrato mágico: este apartado permite confirmar la asistencia y dejar un mensaje para la quinceañera.",
        galeria: "La cámara de los tesoros reúne las fotografías del evento. Toca una imagen para ampliarla.",
      },
    },
  };
})(window.CS = window.CS || {});
