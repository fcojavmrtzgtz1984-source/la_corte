/**
 * LA CORTE DE LAS SOMBRAS — CONFIRMACIÓN DE ASISTENCIA (MODO DEMO)
 * =================================================================
 * La lógica de envío vive en services/rsvp-service.js.
 */
(function (CS) {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  CS.renderRsvpFormHTML = function (universe) {
    var id = universe.id;
    var maxGuests = CS.EVENT_CONFIG.rsvp.maxAsistentes || 6;
    var options = "";
    for (var n = 1; n <= maxGuests; n++) {
      options += '<option value="' + n + '">' + n + " " + (n === 1 ? "persona" : "personas") + "</option>";
    }

    return (
      '<div class="rsvp-widget" data-rsvp-widget data-universe="' + id + '">' +
        '<span class="rsvp-demo-tag">Modo demostración · no se envía a ningún servidor</span>' +
        '<form class="rsvp-form" novalidate>' +
          '<div class="rsvp-field">' +
            '<label for="rsvp-nombre-' + id + '">Nombre del invitado</label>' +
            '<input id="rsvp-nombre-' + id + '" class="rsvp-input" type="text" name="nombre" placeholder="Escribe tu nombre completo" required autocomplete="name" />' +
            '<span class="rsvp-error" data-err="nombre" aria-live="polite"></span>' +
          "</div>" +
          '<fieldset class="rsvp-field">' +
            "<legend>¿Nos acompañarás?</legend>" +
            '<div class="rsvp-radio-group">' +
              '<label class="rsvp-radio-option"><input type="radio" name="asistencia" value="si" checked /><span>Sí, asistiré</span></label>' +
              '<label class="rsvp-radio-option"><input type="radio" name="asistencia" value="no" /><span>No podré asistir</span></label>' +
            "</div>" +
            '<span class="rsvp-error" data-err="asistencia" aria-live="polite"></span>' +
          "</fieldset>" +
          '<div class="rsvp-field" data-asistentes-wrap>' +
            '<label for="rsvp-asistentes-' + id + '">Número de asistentes</label>' +
            '<select id="rsvp-asistentes-' + id + '" class="rsvp-select" name="asistentes">' + options + "</select>" +
            '<span class="rsvp-error" data-err="asistentes" aria-live="polite"></span>' +
          "</div>" +
          '<div class="rsvp-field">' +
            '<label for="rsvp-mensaje-' + id + '">Mensaje para la quinceañera <em>(opcional)</em></label>' +
            '<textarea id="rsvp-mensaje-' + id + '" class="rsvp-textarea" name="mensaje" rows="3" placeholder="Escribe tus mejores deseos…"></textarea>' +
          "</div>" +
          '<button type="submit" class="btn-lux btn-lux--full">' + universe.textos.rsvpBoton + "</button>" +
        "</form>" +
        '<div class="rsvp-feedback" data-rsvp-feedback hidden></div>' +
      "</div>"
    );
  };

  CS.mountRsvpForm = function (container, universeId) {
    var widget = container.querySelector('[data-rsvp-widget][data-universe="' + universeId + '"]');
    if (!widget) return;

    var form = widget.querySelector("form");
    var feedback = widget.querySelector("[data-rsvp-feedback]");
    var asistentesWrap = widget.querySelector("[data-asistentes-wrap]");

    form.querySelectorAll('input[name="asistencia"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var checked = form.querySelector('input[name="asistencia"]:checked');
        asistentesWrap.hidden = !(checked && checked.value === "si");
      });
    });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      widget.querySelectorAll("[data-err]").forEach(function (el) { el.textContent = ""; });

      var fd = new FormData(form);
      var result;
      try {
        result = await CS.submitRsvp({
          nombre: fd.get("nombre"),
          asistencia: fd.get("asistencia"),
          asistentes: fd.get("asistentes"),
          mensaje: fd.get("mensaje"),
          universoOrigen: universeId,
        });
      } catch (err) {
        result = { ok: false, errors: { nombre: "No fue posible registrar la respuesta. Intenta de nuevo." } };
      }

      if (!result.ok) {
        Object.keys(result.errors || {}).forEach(function (key) {
          var el = widget.querySelector('[data-err="' + key + '"]');
          if (el) el.textContent = result.errors[key];
        });
        var firstInvalid = form.querySelector(".rsvp-input");
        if (result.errors && result.errors.nombre && firstInvalid) firstInvalid.focus();
        return;
      }

      var r = result.record;
      form.hidden = true;
      feedback.hidden = false;
      feedback.innerHTML =
        '<div class="rsvp-success-box">' +
          '<span class="rsvp-success-seal" aria-hidden="true">' + CS.getSealHTML(CS.getUniverseById(universeId)) + "</span>" +
          '<h4 class="rsvp-success-title">¡Gracias, ' + escapeHtml(r.nombre) + "!</h4>" +
          '<p class="rsvp-success-text">' +
            (r.asistencia === "si"
              ? "Tu confirmación para <strong>" + r.asistentes + " " + (r.asistentes === 1 ? "persona" : "personas") + "</strong> quedó registrada en esta demostración."
              : "Registramos que no podrás acompañarnos. Gracias por avisar.") +
          "</p>" +
          '<p class="rsvp-success-note">Modo demostración: la respuesta se guardó solo en este navegador. En la versión final se enviará al sistema de invitados.</p>' +
          '<button type="button" class="btn-ghost" data-rsvp-reset>Probar de nuevo</button>' +
        "</div>";

      feedback.querySelector("[data-rsvp-reset]").addEventListener("click", function () {
        form.reset();
        asistentesWrap.hidden = false;
        form.hidden = false;
        feedback.hidden = true;
      });
    });
  };
})(window.CS = window.CS || {});
