/**
 * LA CORTE DE LAS SOMBRAS — GALERÍA FOTOGRÁFICA Y VISTA AMPLIADA
 * ===============================================================
 * Para usar fotos reales basta con llenar `src` en EVENT_CONFIG.galeria.
 * La vista ampliada usa display:none cuando está cerrada para no dejar
 * capas invisibles sobre la página.
 */
(function (CS) {
  var keyHandler = null;

  function visual(item) {
    if (item.src) {
      return '<img class="gallery-artwork" src="' + item.src + '" alt="' + item.titulo + '" loading="lazy" />';
    }
    return '<div class="gallery-artwork">' + CS.getGalleryArtworkSVG(item) + "</div>";
  }

  CS.renderGalleryGridHTML = function () {
    return (
      '<div class="gallery-grid">' +
      CS.EVENT_CONFIG.galeria.map(function (item, index) {
        return (
          '<button type="button" class="gallery-item gallery-item--' + item.proporcion + ' reveal" data-gallery-index="' + index + '" aria-label="Ampliar: ' + item.titulo + '">' +
            visual(item) +
            '<span class="gallery-caption">' +
              '<span class="gallery-caption-cat">' + item.categoria + "</span>" +
              '<span class="gallery-caption-title">' + item.titulo + "</span>" +
            "</span>" +
            '<span class="gallery-zoom" aria-hidden="true">＋</span>' +
          "</button>"
        );
      }).join("") +
      "</div>"
    );
  };

  CS.mountGallery = function (container) {
    var items = CS.EVENT_CONFIG.galeria;
    var triggers = container.querySelectorAll("[data-gallery-index]");
    if (!triggers.length) return function () {};

    var modal = document.getElementById("vx-lightbox");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "vx-lightbox";
      modal.className = "lightbox-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Vista ampliada de la galería");
      document.body.appendChild(modal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) close();
      });
    }

    var current = 0;
    var lastFocus = null;

    function close() {
      modal.classList.remove("open");
      modal.innerHTML = "";
      if (lastFocus) lastFocus.focus();
    }

    function render(idx) {
      current = (idx + items.length) % items.length;
      var item = items[current];
      modal.innerHTML =
        '<div class="lightbox-card">' +
          '<button type="button" class="lightbox-close" data-lb-close aria-label="Cerrar">✕</button>' +
          '<div class="lightbox-visual">' + visual(item) + "</div>" +
          '<div class="lightbox-body">' +
            "<div>" +
              '<p class="gallery-caption-cat">' + item.categoria + " · " + (current + 1) + " / " + items.length + "</p>" +
              '<h4 class="lightbox-title">' + item.titulo + "</h4>" +
              '<p class="lightbox-text">' + item.descripcion + "</p>" +
            "</div>" +
            '<div class="lightbox-nav-btns">' +
              '<button type="button" class="btn-ghost" data-lb-prev aria-label="Imagen anterior">←</button>' +
              '<button type="button" class="btn-ghost" data-lb-next aria-label="Imagen siguiente">→</button>' +
            "</div>" +
          "</div>" +
        "</div>";
      modal.querySelector("[data-lb-close]").addEventListener("click", close);
      modal.querySelector("[data-lb-prev]").addEventListener("click", function () { render(current - 1); });
      modal.querySelector("[data-lb-next]").addEventListener("click", function () { render(current + 1); });
      modal.querySelector("[data-lb-close]").focus();
    }

    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(current - 1);
      if (e.key === "ArrowRight") render(current + 1);
    };
    document.addEventListener("keydown", keyHandler);

    triggers.forEach(function (el) {
      el.addEventListener("click", function () {
        lastFocus = el;
        render(Number(el.getAttribute("data-gallery-index")));
        modal.classList.add("open");
      });
    });

    return function () {
      if (keyHandler) document.removeEventListener("keydown", keyHandler);
      keyHandler = null;
      modal.classList.remove("open");
      modal.innerHTML = "";
    };
  };
})(window.CS = window.CS || {});
