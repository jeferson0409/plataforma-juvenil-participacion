document.addEventListener('DOMContentLoaded', function () {
  const botonMensaje = document.querySelector('#btnMensaje');
  const mensajeClase = document.querySelector('#mensajeClase');

  if (!botonMensaje || !mensajeClase) {
    console.warn('No se encontró el botón o el elemento de mensaje.');
    return;
  }

  botonMensaje.addEventListener('click', function () {
    mensajeClase.textContent =
      'Clase 27: avanzamos en la estructura del proyecto conectando HTML, CSS y JavaScript.';
    mensajeClase.style.display = 'inline-block';
    mensajeClase.style.opacity = '1';
    botonMensaje.disabled = true;
    botonMensaje.textContent = 'Mensaje mostrado';
  });
});const botonMensaje = document.getElementById("btnMensaje");
const mensajeClase = document.getElementById("mensajeClase");

botonMensaje.addEventListener("click", function () {
  mensajeClase.textContent =
    "Clase 27: avanzamos en la estructura del proyecto conectando HTML, CSS y JavaScript.";
});