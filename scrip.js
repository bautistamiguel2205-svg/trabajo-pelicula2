// PORTAFOLIO JSC - JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Cierra el menú móvil después de seleccionar una sección.
  const menu = document.querySelector("#menu");
  document.querySelectorAll(".navbar-nav .nav-link").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Si alguna imagen externa no carga, muestra una imagen de respaldo.
  const imagenRespaldo = "https://placehold.co/900x600/0b2854/ffffff?text=Imagen+de+portafolio";
  document.querySelectorAll("img").forEach((imagen) => {
    imagen.addEventListener("error", () => {
      if (!imagen.dataset.fallback) {
        imagen.dataset.fallback = "true";
        imagen.src = imagenRespaldo;
      }
    });
  });
});
