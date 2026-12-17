// jQuery básico - Descubre Cochabamba
// $(function () {...}) espera a que la página termine de cargar.
$(function () {

  // ============================================================
  // 1. FILTRAR LOS LUGARES (DOM + eventos + efectos)
  // ============================================================
  function filtrar() {
    let texto = $("#busqueda").val().toLowerCase();   // lo que escribió el usuario
    let categoria = $("#categoria").val();            // categoría elegida
    let zona = $("#zona").val();                      // zona elegida
    let total = 0;

    // Recorremos cada tarjeta (article) del catálogo
    $("#lista-lugares article").each(function () {
      let nombre = $(this).find("h3").text().toLowerCase();
      let coincide = nombre.includes(texto);

      if (categoria !== "" && $(this).data("categoria") !== categoria) {
        coincide = false;
      }
      if (zona !== "" && $(this).data("zona") !== zona) {
        coincide = false;
      }

      if (coincide) {
        $(this).fadeIn(300);    // efecto: aparece suavemente
        total++;
      } else {
        $(this).fadeOut(300);   // efecto: desaparece suavemente
      }
    });

    // Actualizamos los textos de la página
    $("#resultados").text(total === 1 ? "1 lugar" : total + " lugares");
    $("#sin-resultados").prop("hidden", total > 0);
  }

  // Eventos: se filtra al escribir, al cambiar un select o al enviar el formulario
  $("#busqueda").keyup(filtrar);
  $("#categoria").change(filtrar);
  $("#zona").change(filtrar);

  $("#aplicar-filtros").prop("disabled", false);   // el botón venía desactivado
  $("#form-filtros").submit(function (evento) {
    evento.preventDefault();    // evita que se recargue la página
    filtrar();
  });

  // Al limpiar el formulario se vuelven a mostrar todos los lugares
  $("#form-filtros").on("reset", function () {
    setTimeout(filtrar, 0);     // esperamos a que se vacíen los campos
  });

  // ============================================================
  // 2. TARJETAS: cambiar color al pasar el mouse
  // ============================================================
  $("#lista-lugares article").mouseenter(function () {
    $(this).css("background-color", "#e3fcec");
  });
  $("#lista-lugares article").mouseleave(function () {
    $(this).css("background-color", "");
  });

  // ============================================================
  // 3. FORMULARIO "PROPONER UN LUGAR"
  // ============================================================
  $("#form-lugar button[type=submit]").prop("disabled", false);

  // Contador de letras: creamos un elemento nuevo debajo del textarea
  $("#descripcion-lugar").after("<small id='contador'>0 / 800</small>");
  $("#descripcion-lugar").keyup(function () {
    $("#contador").text($(this).val().length + " / 800");
  });

  $("#form-lugar").submit(function (evento) {
    evento.preventDefault();
    let nombre = $("#nombre-lugar").val();

    // Mensaje con efecto: primero se oculta, luego baja suavemente
    $("#estado-propuesta")
      .hide()
      .text("¡Gracias! Tu propuesta \"" + nombre + "\" fue enviada a revisión.")
      .slideDown(400);

    // Agregamos el nombre a la lista de propuestas
    $("#propuestas").append($("<li>").text("Propuesta enviada: " + nombre));

    this.reset();                 // vacía el formulario
    $("#contador").text("0 / 800");
  });

});
