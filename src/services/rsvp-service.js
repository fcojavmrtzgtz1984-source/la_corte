/**
 * LA CORTE DE LAS SOMBRAS — SERVICIO DE CONFIRMACIÓN (RSVP)
 * ==========================================================
 */
(function (CS) {
  var DEMO_STORAGE_KEY = "corte_sombras_rsvp_demo_v1";

  CS.validateRsvpPayload = function (payload) {
    var errors = {};
    var nombre = (payload.nombre || "").trim();
    var asistentes = Number(payload.asistentes);
    var asistencia = payload.asistencia;

    if (!nombre || nombre.length < 3) {
      errors.nombre = "Por favor ingresa tu nombre completo (mínimo 3 caracteres).";
    }

    if (asistencia !== "si" && asistencia !== "no") {
      errors.asistencia = "Selecciona si podrás acompañarnos en esta celebración.";
    }

    if (asistencia === "si") {
      var max = CS.EVENT_CONFIG.rsvp.maxAsistentes || 6;
      if (!Number.isInteger(asistentes) || asistentes < 1 || asistentes > max) {
        errors.asistentes = "Ingresa un número de asistentes entre 1 y " + max + ".";
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  };

  CS.getDemoRsvps = function () {
    try {
      var raw = localStorage.getItem(DEMO_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  };

  CS.submitRsvp = async function (payload) {
    var validation = CS.validateRsvpPayload(payload);
    if (!validation.valid) {
      return { ok: false, errors: validation.errors };
    }

    var record = {
      id: "rsvp-" + Date.now(),
      nombre: payload.nombre.trim(),
      asistencia: payload.asistencia,
      asistentes: payload.asistencia === "si" ? Number(payload.asistentes) : 0,
      mensaje: (payload.mensaje || "").trim(),
      universoOrigen: payload.universoOrigen || "portada",
      fechaRegistro: new Date().toISOString(),
      modo: CS.EVENT_CONFIG.rsvp.modo,
    };

    var mode = CS.EVENT_CONFIG.rsvp.modo;
    if (mode === "demo") {
      try {
        var existing = CS.getDemoRsvps();
        existing.unshift(record);
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(existing.slice(0, 20)));
      } catch (e) {}
      return {
        ok: true,
        mode: "demo",
        record: record,
        notice:
          "Modo DEMO activo: Tu respuesta ha sido registrada localmente en este navegador para fines de demostración.",
      };
    }

    if (mode === "google-sheets" || mode === "custom") {
      var url = CS.EVENT_CONFIG.rsvp.endpointUrl;
      if (!url) throw new Error("Falta configurar EVENT_CONFIG.rsvp.endpointUrl");
      var res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error("Error HTTP " + res.status + " al enviar RSVP");
      return { ok: true, mode: mode, record: record };
    }

    return { ok: false, errors: { general: "Modo RSVP no reconocido." } };
  };
})(window.CS = window.CS || {});
