$(document).ready(function () {
  $("#verifyForm").on("submit", function (e) {
    e.preventDefault(); // Evita que se recargue la página

    // Capturamos los datos y quitamos espacios
    const codeIngresado = $("#verificationCode").val().trim().toUpperCase();
    const passportIngresado = $("#passport").val().trim().toUpperCase();

    let usuarioEncontrado = null;

    // 1. Buscamos en la lista de credenciales
    // Validamos que el archivo credenciales.js se haya cargado
    if (typeof window.listaCredenciales !== "undefined") {
      for (let i = 0; i < window.listaCredenciales.length; i++) {
        let credencial = window.listaCredenciales[i];

        if (
          credencial.codigo.toUpperCase() === codeIngresado &&
          credencial.pasaporte.toUpperCase() === passportIngresado
        ) {
          usuarioEncontrado = credencial;
          break; // Lo encontramos, detenemos la búsqueda
        }
      }
    } else {
      console.error("Error: No se encontró el archivo credenciales.js");
    }

    // ==========================================
    // 2. LÓGICA DE ÉXITO O ERROR
    // ==========================================
    if (usuarioEncontrado) {
      // --- ÉXITO ---

      // En login.js, dentro del if(usuarioEncontrado):
      sessionStorage.setItem("usuarioLogueado", "true");
      // Guardamos la ruta del archivo de datos en la sesión
      sessionStorage.setItem(
        "archivoDatosUsuario",
        usuarioEncontrado.archivo_datos,
      );

      // B. Mostramos mensaje de éxito
      $("#loginMessage")
        .text("Verificación exitosa. Redirigiendo...")
        .css("color", "green");

      // C. Redirigimos después de 1 segundo
      setTimeout(function () {
        window.location.href = usuarioEncontrado.url_destino;
      }, 1000);
    } else {
      // --- ERROR ---

      // A. Nos aseguramos de que NO haya sesión activa (Borramos por si acaso)
      sessionStorage.removeItem("logueado");

      // B. Mostramos mensaje de error
      $("#loginMessage")
        .text("Código de verificación o Pasaporte incorrectos.")
        .css("color", "red");

      // C. Limpiamos los campos para que intente de nuevo
      $("#verificationCode").val("");
      $("#passport").val("");

      // D. Ponemos el cursor de nuevo en el primer campo
      $("#verificationCode").focus();
    }
  });
});
