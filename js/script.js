/* ================================================================
   SCRIPT.JS — EDEN SYSTEMS
   Funciones de interacción compartidas.

   CONTENIDO:
   1. Fecha dinámica en el encabezado (mismo día/mes que hoy pero en 2056)
   2. Efecto shrink en el navbar al hacer scroll
   3. Cierre del menú hamburguesa en móvil al pulsar un link
   4. Formulario newsletter: mensaje de éxito al enviar
================================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* ================================================================
     1. FECHA DINÁMICA EN 2056
     Toma el día y el mes actuales del ordenador del usuario
     y los muestra en formato "DD MON 2056".
     El año siempre es 2056 — es la fecha del sistema distópico.
     El span id="fecha-sistema" está en el encabezado del index.html.
  ================================================================ */
  const spanFecha = document.getElementById("fecha-sistema");

  if (spanFecha) {
    const ahora   = new Date();
    const dia     = String(ahora.getDate()).padStart(2, "0"); /* "05", "12", etc. */
    const meses   = ["JAN","FEB","MAR","APR","MAY","JUN",
                     "JUL","AUG","SEP","OCT","NOV","DEC"];
    const mes     = meses[ahora.getMonth()];

    /* Resultado ejemplo: "02 MAY 2056" */
    spanFecha.textContent = dia + " " + mes + " 2056";
  }


  /* ================================================================
     2. EFECTO SHRINK EN EL NAVBAR
     Al bajar más de 80px de scroll, se añade la clase "navbar-shrink"
     que en el CSS reduce el padding del navbar.
  ================================================================ */
  const navbar = document.getElementById("navPrincipal");

  if (navbar) {
    function actualizarNavbar() {
      if (window.scrollY > 80) {
        navbar.classList.add("navbar-shrink");
      } else {
        navbar.classList.remove("navbar-shrink");
      }
    }
    window.addEventListener("scroll", actualizarNavbar);
    actualizarNavbar(); /* Por si la página se abre ya a mitad */
  }


  /* ================================================================
     3. CERRAR MENÚ HAMBURGUESA EN MÓVIL
     En móvil el menú se despliega al pulsar la hamburguesa.
     Cuando el usuario pulsa un link, lo cerramos automáticamente.
  ================================================================ */
  const linksNav = document.querySelectorAll("#menuResponsivo .nav-link");

  linksNav.forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = document.getElementById("menuResponsivo");
      if (menu && menu.classList.contains("show")) {
        /* "show" es la clase que Bootstrap añade cuando el menú está abierto */
        const toggler = document.querySelector(".navbar-toggler");
        if (toggler) toggler.click();
      }
    });
  });


  /* ================================================================
     4. FORMULARIO NEWSLETTER
     Al hacer submit, oculta el botón y muestra el mensaje de éxito.
     Nota: esto es solo visual (frontend).
     Para enviar emails de verdad necesitarías un servidor (backend).
  ================================================================ */
  const formulario   = document.getElementById("formulario-newsletter");
  const mensajeExito = document.getElementById("mensajeExito");
  const botonEnviar  = document.getElementById("boton-enviar");

  if (formulario) {
    formulario.addEventListener("submit", function (e) {
      e.preventDefault(); /* Evita que el formulario recargue la página */
      if (botonEnviar)  botonEnviar.style.display  = "none";
      if (mensajeExito) mensajeExito.classList.remove("d-none");
      /* d-none es la clase Bootstrap para display:none */
    });
  }

});
