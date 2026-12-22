
// BETANIA - NAVEGACION PRINCIPAL

function mostrarSeccion(seccion) {

  // Ocultar inicio
  document.querySelector(".bienvenida").hidden = true;
  document.querySelector(".menu-principal").hidden = true;

  // Ocultar todas las pantallas internas
  document.querySelectorAll(".pantalla-interna").forEach(pantalla => {
    pantalla.hidden = true;
  });

  // Mostrar pantalla seleccionada
  const pantalla = document.getElementById("pantalla-" + seccion);

  if (pantalla) {
    pantalla.hidden = false;
  }

}

function volverInicio() {

  // Ocultar todas las pantallas internas
  document.querySelectorAll(".pantalla-interna").forEach(pantalla => {
    pantalla.hidden = true;
  });

  // Mostrar inicio
  document.querySelector(".bienvenida").hidden = false;
  document.querySelector(".menu-principal").hidden = false;

}

document.addEventListener("DOMContentLoaded", function () {
  console.log("Betania se inició correctamente");
});
