// ============================================================
// Ingreso al administrador
// ============================================================
// OJO: esto es un ingreso de práctica. Como está escrito en JavaScript,
// cualquiera que mire el código puede ver el usuario y la contraseña.
// En un proyecto real la comprobación la hace un servidor.

const USUARIO = "grupo3";
const CLAVE = "Cocha-2026-Web";

$(function () {

  // Muestra el administrador y esconde el formulario de ingreso
  function entrar() {
    $("#login").hide();
    $("#panel").show();
    $("#menu-admin").show();
  }

  // sessionStorage recuerda que ya entraste hasta que cierres la pestaña
  if (sessionStorage.getItem("sesion") === "si") {
    entrar();
  }

  // EVENTO: al enviar el formulario de ingreso
  $("#login").submit(function (evento) {
    evento.preventDefault();   // evita que se recargue la página

    if ($("#usuario").val().trim() === USUARIO && $("#clave").val() === CLAVE) {
      sessionStorage.setItem("sesion", "si");
      this.reset();
      $("#error-login").text("");
      entrar();
    } else {
      $("#error-login").text("Usuario o contraseña incorrectos.");
    }
  });

  // EVENTO: clic en "Salir"
  $("#salir").click(function (evento) {
    evento.preventDefault();
    sessionStorage.removeItem("sesion");
    location.reload();   // recarga y vuelve a pedir los datos
  });

});
