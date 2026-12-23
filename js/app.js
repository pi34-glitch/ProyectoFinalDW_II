// ============================================================
// Cocha Descubre - JavaScript y jQuery
// ============================================================
// Recordatorio de jQuery:
//   $("#algo")   busca el elemento con id="algo"
//   $(".algo")   busca los elementos con class="algo"
//   $(this)      es el elemento donde ocurrió el evento

// $(function () { ... }) espera a que la página termine de cargar
// y recién ahí ejecuta el código que está adentro.
$(function () {

  // ============================================================
  // 1. VARIABLES
  // ============================================================

  // "let" es para valores que sí cambian.
  let categoriaElegida = "todos";   // categoría que se eligió en el menú
  let etiquetasOcultas = [];        // lista de etiquetas que no queremos ver


  // ============================================================
  // 2. CATEGORÍAS: crear el menú y la lista del formulario
  // ============================================================
  // leerLista y guardarLista están en comun.js, porque el admin también las usa.

  function crearMenu() {
    for (let i = 0; i < categorias.length; i++) {
      let categoria = categorias[i];

      // Enlace del menú
      let enlace = $("<a></a>").text(categoria.nombre);
      enlace.attr("href", "#filtros");
      enlace.attr("data-categoria", categoria.id);
      $(".enlace-proponer").before(enlace);        // .before() lo pone antes de "Proponer lugar"

      // Grupo de opciones del formulario de propuesta
      let grupo = $("<optgroup></optgroup>");
      grupo.attr("label", categoria.nombre);
      grupo.attr("data-categoria", categoria.id);

      for (let j = 0; j < categoria.subcategorias.length; j++) {
        grupo.append($("<option></option>").text(categoria.subcategorias[j]));
      }
      $("#tipo-lugar").append(grupo);
    }
  }


  // ============================================================
  // 3. CREAR LAS TARJETAS A PARTIR DE LOS DATOS (datos.js)
  // ============================================================
  function crearTarjetas() {

    // "for" recorre la lista de lugares, uno por uno
    for (let i = 0; i < lugares.length; i++) {
      let lugar = lugares[i];   // el lugar de esta vuelta

      // Copiamos el HTML de la plantilla y lo convertimos en un elemento jQuery
      let tarjeta = $($("#plantilla-tarjeta").html().trim());

      // .attr() pone un atributo en el elemento
      tarjeta.attr("data-id", lugar.id);
      tarjeta.attr("data-categoria", lugar.categoria);
      tarjeta.attr("data-etiquetas", lugar.etiquetas.join(" "));  // join une la lista en un texto

      // .find() busca DENTRO de la tarjeta, .text() escribe un texto
      tarjeta.find(".nombre").text(lugar.nombre);
      tarjeta.find(".tipo").text(lugar.tipo);
      tarjeta.find(".resumen").text(lugar.resumen);
      tarjeta.find(".detalle").text(lugar.detalle);
      tarjeta.find(".ubicacion").text(lugar.ubicacion);

      // Imagen de portada: es la primera foto de la lista (posición 0)
      tarjeta.find(".portada").attr("src", lugar.fotos[0]);
      tarjeta.find(".portada").attr("alt", "Ilustración de " + lugar.nombre);

      // Agregamos las etiquetas pequeñas de la tarjeta
      for (let j = 0; j < lugar.etiquetas.length; j++) {
        let nombre = nombresEtiquetas[lugar.etiquetas[j]];
        let chip = $("<li></li>").text(nombre);      // crea un <li> nuevo
        tarjeta.find(".chips").append(chip);         // .append() lo agrega al final
      }

      // Por último agregamos la tarjeta completa a la página
      $("#lista-lugares").append(tarjeta);

      // Preparamos la galería, el promedio y los comentarios de esta tarjeta
      mostrarFoto(tarjeta, 0);
      mostrarResenas(tarjeta);
    }
  }


  // ============================================================
  // 4. FILTRAR POR CATEGORÍA Y POR ETIQUETA
  // ============================================================

  // Devuelve true si la tarjeta pertenece a la categoría elegida
  function esDeLaCategoria(tarjeta) {
    if (categoriaElegida === "todos") {
      return true;
    }
    return tarjeta.attr("data-categoria") === categoriaElegida;
  }

  // Devuelve true si la tarjeta tiene alguna etiqueta oculta
  function tieneEtiquetaOculta(tarjeta) {
    let etiquetas = tarjeta.attr("data-etiquetas").split(" ");  // split separa el texto en una lista

    for (let i = 0; i < etiquetas.length; i++) {
      if (etiquetasOcultas.includes(etiquetas[i])) {   // includes: ¿está en la lista?
        return true;
      }
    }
    return false;
  }

  // Crea los botones de las etiquetas que existen en la categoría elegida
  function crearBotonesEtiquetas() {
    let etiquetas = [];   // aquí juntamos las etiquetas sin repetir

    for (let i = 0; i < lugares.length; i++) {
      let lugar = lugares[i];

      // "||" significa "o"
      if (categoriaElegida === "todos" || lugar.categoria === categoriaElegida) {
        for (let j = 0; j < lugar.etiquetas.length; j++) {
          let etiqueta = lugar.etiquetas[j];

          if (!etiquetas.includes(etiqueta)) {   // "!" significa "no"
            etiquetas.push(etiqueta);            // push agrega a la lista
          }
        }
      }
    }

    $("#filtro-etiquetas").empty();   // .empty() borra los botones anteriores

    for (let i = 0; i < etiquetas.length; i++) {
      let boton = $("<button></button>");              // crea un botón
      boton.attr("type", "button");
      boton.attr("class", "etiqueta");
      boton.attr("data-etiqueta", etiquetas[i]);
      boton.attr("aria-pressed", "false");             // todavía no está marcado
      boton.text(nombresEtiquetas[etiquetas[i]]);
      $("#filtro-etiquetas").append(boton);
    }
  }

  // Muestra u oculta cada tarjeta
  function filtrar() {
    let total = 0;            // cuántas tarjetas quedan visibles
    let deLaCategoria = 0;    // cuántas tarjetas tiene la categoría

    // .each() repite la función para cada tarjeta
    $("#lista-lugares article").each(function () {
      let tarjeta = $(this);

      tarjeta.stop(true, true);   // detiene la animación anterior
      tarjeta.hide();             // primero la ocultamos

      if (esDeLaCategoria(tarjeta)) {
        deLaCategoria = deLaCategoria + 1;

        if (!tieneEtiquetaOculta(tarjeta)) {
          tarjeta.fadeIn(300);    // aparece suavemente en 300 milisegundos
          total = total + 1;
        }
      }
    });

    // Actualizamos el texto del contador
    if (total === 1) {
      $("#resultados").text("1 lugar");
    } else {
      $("#resultados").text(total + " lugares");
    }

    // Mensaje cuando no hay nada para mostrar
    if (total > 0) {
      $("#sin-resultados").hide();
    } else if (deLaCategoria === 0) {
      $("#sin-resultados").text("Todavía no hay lugares en esta sección.").show();
    } else {
      $("#sin-resultados").text("Ocultaste todos los lugares. Revisa las etiquetas.").show();
    }
  }

  // EVENTO: clic en un enlace del menú
  // Se usa .on() porque los enlaces se crean con JavaScript.
  $("nav").on("click", "a[data-categoria]", function (evento) {
    evento.preventDefault();   // evita que el enlace salte de golpe

    categoriaElegida = $(this).attr("data-categoria");  // leemos la categoría del enlace
    etiquetasOcultas = [];                              // volvemos a mostrar todo

    $("a[data-categoria]").removeClass("activa");   // quita el color a todos
    $(this).addClass("activa");                     // pinta solo el elegido

    crearBotonesEtiquetas();
    filtrar();

    // [0] saca el elemento "normal" de JavaScript para usar scrollIntoView
    $("#filtros")[0].scrollIntoView({ behavior: "smooth" });
  });

  // EVENTO: clic en un botón de etiqueta.
  // Se usa .on() porque los botones se crean después, con JavaScript.
  $("#filtro-etiquetas").on("click", ".etiqueta", function () {
    let etiqueta = $(this).attr("data-etiqueta");

    if (etiquetasOcultas.includes(etiqueta)) {
      // Ya estaba oculta: la quitamos de la lista
      let posicion = etiquetasOcultas.indexOf(etiqueta);  // en qué posición está
      etiquetasOcultas.splice(posicion, 1);               // splice borra 1 elemento
      $(this).attr("aria-pressed", "false");
    } else {
      // No estaba oculta: la agregamos
      etiquetasOcultas.push(etiqueta);
      $(this).attr("aria-pressed", "true");
    }

    filtrar();
  });

  // EVENTO: clic en "Mostrar todas las etiquetas"
  $("#mostrar-todos").click(function () {
    etiquetasOcultas = [];
    $(".etiqueta").attr("aria-pressed", "false");
    filtrar();
  });


  // ============================================================
  // 5. TARJETAS: resaltar al pasar el mouse, abrir y cerrar la ficha
  // ============================================================

  // mouseenter: el mouse entra a la tarjeta
  $("#lista-lugares").on("mouseenter", "article", function () {
    $(this).addClass("resaltada");      // la clase está en el CSS
  });

  // mouseleave: el mouse sale de la tarjeta
  $("#lista-lugares").on("mouseleave", "article", function () {
    $(this).removeClass("resaltada");
  });

  // Abrir la ficha
  $("#lista-lugares").on("click", ".ver-ficha", function () {
    // .closest() busca hacia arriba: la tarjeta que contiene este botón
    let tarjeta = $(this).closest("article");
    tarjeta.find("dialog")[0].showModal();   // showModal abre la ventana
  });

  // Cerrar la ficha
  $("#lista-lugares").on("click", ".cerrar-ficha", function () {
    let tarjeta = $(this).closest("article");
    tarjeta.find("dialog")[0].close();
  });


  // ============================================================
  // 6. GALERÍA DE FOTOS
  // ============================================================

  // Busca en la lista "lugares" el lugar que tiene ese id
  function buscarLugar(id) {
    for (let i = 0; i < lugares.length; i++) {
      if (lugares[i].id === id) {
        return lugares[i];
      }
    }
  }

  // Muestra la foto número "posicion" dentro de una tarjeta
  function mostrarFoto(tarjeta, posicion) {
    let lugar = buscarLugar(tarjeta.attr("data-id"));

    tarjeta.attr("data-foto", posicion);    // recordamos qué foto se está viendo
    tarjeta.find(".foto").attr("src", lugar.fotos[posicion]);
    tarjeta.find(".foto").attr("alt", "Ilustración " + (posicion + 1) + " de " + lugar.nombre);
    tarjeta.find(".posicion").text((posicion + 1) + " de " + lugar.fotos.length);
  }

  // Botón "siguiente"
  $("#lista-lugares").on("click", ".siguiente", function () {
    let tarjeta = $(this).closest("article");
    let lugar = buscarLugar(tarjeta.attr("data-id"));
    let posicion = Number(tarjeta.attr("data-foto"));   // Number convierte texto a número

    posicion = posicion + 1;
    if (posicion === lugar.fotos.length) {   // si pasamos la última, volvemos a la primera
      posicion = 0;
    }

    mostrarFoto(tarjeta, posicion);
  });

  // Botón "anterior"
  $("#lista-lugares").on("click", ".anterior", function () {
    let tarjeta = $(this).closest("article");
    let lugar = buscarLugar(tarjeta.attr("data-id"));
    let posicion = Number(tarjeta.attr("data-foto"));

    posicion = posicion - 1;
    if (posicion < 0) {                      // antes de la primera está la última
      posicion = lugar.fotos.length - 1;
    }

    mostrarFoto(tarjeta, posicion);
  });


  // ============================================================
  // 7. RESEÑAS: calificación, comentarios y promedio
  // ============================================================

  // Escribe los comentarios y el promedio de una tarjeta
  function mostrarResenas(tarjeta) {
    let id = tarjeta.attr("data-id");
    let resenas = leerLista("resenas-" + id);   // cada lugar tiene su propia lista

    tarjeta.find(".comentarios").empty();       // borramos para no repetir

    if (resenas.length === 0) {
      tarjeta.find(".promedio").text("Sin calificaciones");
      tarjeta.find(".sin-resenas").show();
    } else {
      tarjeta.find(".sin-resenas").hide();

      let suma = 0;
      for (let i = 0; i < resenas.length; i++) {
        suma = suma + resenas[i].calificacion;

        let texto = "★ " + resenas[i].calificacion + " de 5: " + resenas[i].comentario;
        let elemento = $("<li></li>").text(texto);   // .text() escribe sin interpretar HTML
        tarjeta.find(".comentarios").append(elemento);
      }

      let promedio = suma / resenas.length;
      // toFixed(1) deja un solo decimal
      tarjeta.find(".promedio").text("★ " + promedio.toFixed(1) + " de 5 (reseñas: " + resenas.length + ")");
    }
  }

  // EVENTO: enviar el formulario de reseña
  $("#lista-lugares").on("submit", ".form-resena", function (evento) {
    evento.preventDefault();    // evita que la página se recargue

    let formulario = $(this);
    let tarjeta = formulario.closest("article");
    let id = tarjeta.attr("data-id");

    // .val() lee lo que escribió el usuario
    let calificacion = Number(formulario.find(".calificacion").val());
    let comentario = formulario.find(".comentario").val().trim();   // trim quita espacios

    if (comentario === "") {
      formulario.find(".aviso-resena").text("Escribe un comentario.");
      return;   // return detiene la función
    }

    let resenas = leerLista("resenas-" + id);
    resenas.push({ calificacion: calificacion, comentario: comentario });
    guardarLista("resenas-" + id, resenas);

    this.reset();   // vacía el formulario
    formulario.find(".aviso-resena").text("¡Gracias por tu reseña!");
    mostrarResenas(tarjeta);
  });


  // ============================================================
  // 8. FORMULARIO "PROPONER UN LUGAR"
  // ============================================================

  // Escribe en la página la lista de propuestas guardadas
  function mostrarPropuestas() {
    let propuestas = leerLista("propuestas");

    $("#propuestas").empty();

    for (let i = 0; i < propuestas.length; i++) {
      let texto = propuestas[i].nombre + " (pendiente de revisión)";
      $("#propuestas").append($("<li></li>").text(texto));
    }

    // El título y el botón de borrar solo se ven si hay propuestas
    if (propuestas.length === 0) {
      $("#bloque-propuestas").hide();
    } else {
      $("#bloque-propuestas").show();
    }
  }

  // Contador de letras. El evento "input" ocurre cada vez que cambia el texto.
  $("#descripcion-lugar").on("input", function () {
    let cantidad = $(this).val().length;   // length cuenta las letras
    $("#contador").text(cantidad + " / 800");
  });

  // EVENTO: enviar el formulario
  $("#form-lugar").submit(function (evento) {
    evento.preventDefault();

    // Juntamos las casillas marcadas
    let etiquetas = [];
    $("input[name=etiquetas]:checked").each(function () {
      etiquetas.push($(this).val());
    });

    // Creamos un objeto con los datos del formulario
    let propuesta = {
      nombre: $("#nombre-lugar").val().trim(),
      id: "propuesta-" + Date.now(),                  // número que no se repite
      categoria: $("#tipo-lugar option:selected").parent().attr("data-categoria"),
      subcategoria: $("#tipo-lugar").val(),
      descripcion: $("#descripcion-lugar").val().trim(),
      etiquetas: etiquetas,
      zona: $("#zona-lugar").val(),
      direccion: $("#direccion-lugar").val().trim(),
      fuente: $("#fuente-lugar").val().trim(),
      foto: $("#foto-lugar").val().trim()
    };

    // Validación: "required" acepta solo espacios, por eso revisamos aquí
    if (propuesta.nombre === "" || propuesta.descripcion === "" ||
        propuesta.direccion === "" || propuesta.fuente === "") {
      $("#estado-propuesta").text("Completa todos los campos obligatorios.").show();
      return;
    }

    let propuestas = leerLista("propuestas");
    propuestas.push(propuesta);
    guardarLista("propuestas", propuestas);

    this.reset();   // vacía el formulario

    // Mensaje con efecto: se oculta y luego baja suavemente
    $("#estado-propuesta")
      .hide()
      .text("¡Gracias! \"" + propuesta.nombre + "\" quedó guardado en este navegador, pendiente de revisión.")
      .slideDown(400);

    mostrarPropuestas();
  });

  // El evento "reset" ocurre al limpiar o vaciar el formulario
  $("#form-lugar").on("reset", function () {
    $("#contador").text("0 / 800");
  });

  // Botón para borrar las propuestas guardadas
  $("#borrar-propuestas").click(function () {
    // confirm muestra una pregunta con Aceptar y Cancelar
    if (confirm("¿Borrar todas las propuestas guardadas?")) {
      localStorage.removeItem("propuestas");
      $("#estado-propuesta").text("");
      mostrarPropuestas();
    }
  });


  // ============================================================
  // 9. INICIO: esto se ejecuta al abrir la página
  // ============================================================
  crearMenu();
  crearTarjetas();
  crearBotonesEtiquetas();
  filtrar();
  mostrarPropuestas();

});
