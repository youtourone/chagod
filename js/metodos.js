$(document).ready(function () {
  // Si no hay una sesión guardada, lo devolvemos al login
  if (sessionStorage.getItem("logueado") !== "true") {
    window.location.href = "login.html";
  }

  const d = window.datos;

  // Recorremos el objeto de datos
  for (let key in d) {
    if (d.hasOwnProperty(key)) {
      // Buscamos si existe un elemento con ese ID en el HTML
      const $element = $("#" + key);

      // Si el elemento existe, le insertamos el texto
      if ($element.length) {
        $element.text(d[key]);
      }
    }
  }

  // Manejo especial para los enlaces (Email y Teléfono)
  // porque necesitamos cambiar el href además del texto
  if (d.email) {
    $("#email")
      .text(d.email)
      .attr("href", "mailto:" + d.email);
  }
  if (d.phone) {
    $("#phone")
      .text(d.phone)
      .attr("href", "tel:" + d.phone);
  }
});
