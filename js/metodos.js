$(document).ready(function () {
  // ==========================================
  // 1. VALIDACIÓN DE SESIÓN
  // ==========================================
  // Ajustamos la clave a "usuarioLogueado" que es la que usamos en login.js
  if (sessionStorage.getItem("usuarioLogueado") !== "true") {
    window.location.replace("login.html"); // replace borra el historial para que no pueda volver atrás
    return; // Detenemos la ejecución aquí
  }

  // ==========================================
  // 2. CARGA DINÁMICA DEL ARCHIVO DE DATOS
  // ==========================================
  // Leemos la ruta del archivo de datos que guardamos en el login
  const archivoDatos = sessionStorage.getItem("archivoDatosUsuario");

  if (!archivoDatos) {
    console.error("No se encontró el archivo de datos en la sesión.");
    window.location.replace("login.html");
    return;
  }

  // Usamos $.getScript (AJAX de jQuery) para cargar el archivo .js
  $.getScript(archivoDatos)
    .done(function (script, textStatus) {
      // ¡ESTE CÓDIGO SE EJECUTA CUANDO EL DATA_XXX.JS YA CARGÓ!
      console.log("Datos cargados con éxito desde: " + archivoDatos);

      // Llamamos a la función que llena el HTML
      poblarInterfaz();
    })
    .fail(function (jqxhr, settings, exception) {
      console.error("Error al cargar el archivo de datos: ", exception);
      alert(
        "Hubo un error al cargar tu reserva. Por favor, inicia sesión de nuevo.",
      );
    });

  // ==========================================
  // 3. FUNCIÓN PARA POBLAR EL HTML
  // ==========================================
  function poblarInterfaz() {
    const d = window.datos; // Ahora window.datos SÍ existe

    if (!d) {
      console.error(
        "El objeto window.datos no está definido en el archivo cargado.",
      );
      return;
    }

    // Recorremos el objeto de datos
    for (let key in d) {
      if (d.hasOwnProperty(key)) {
        const $element = $("#" + key);

        if ($element.length) {
          $element.text(d[key]);
        }
      }
    }

    // Manejo especial para los enlaces (Email y Teléfono)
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

        // ==========================================
    // LÓGICA PARA OCULTAR LAS TARJETAS DE ESCALA
    // ==========================================
    
    if (d.SinEscala === true) {
        // Ocultamos la tarjeta 2 del modal izquierdo y del derecho
        $("#izq_tarjeta_vuelo_2").hide(); 
        $("#der_tarjeta_vuelo_2").hide(); 
        
        // Cambiamos el texto de las tarjetas principales
        $(".stop-label").text("Directo");
        $(".dot-stop").hide(); 
    } else {
        // Mostramos ambas
        $("#izq_tarjeta_vuelo_2").show();
        $("#der_tarjeta_vuelo_2").show();
        
        $(".stop-label").text("1 escala");
        $(".dot-stop").show();
    }

    // IMPORTANTE: Si tienes inicializaciones de modales u otros scripts
    // que dependen del HTML lleno, deberías llamarlos aquí al final.
    // Por ejemplo: inicializarModales();
  }
});
