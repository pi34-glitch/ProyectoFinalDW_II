// ============================================================
// Cocha Descubre - Administración (JavaScript y jQuery)
// ============================================================
// Las listas "lugares" y "categorias" vienen de datos.js y comun.js.
// CRUD = Crear, Leer, Actualizar (Update) y Borrar (Delete).

$(function () {

  // ============================================================
  // 1. FUNCIONES DE AYUDA
  // ============================================================

  // Muestra un mensaje arriba
  function avisar(mensaje) {
    $("#aviso").text(mensaje);
  }

  // Devuelve la posición del elemento que tiene ese id, o -1 si no está
  function buscarPosicion(lista, id) {
    for (let i = 0; i < lista.length; i++) {
      if (lista[i].id === id) {
        return i;
      }
    }
    return -1;
  }

  // Crea un renglón <li> con un texto. El data-id recuerda de quién es.
  function crearRenglon(texto, id) {
    let renglon = $("<li></li>").attr("data-id", id);
    renglon.append($("<span class='texto'></span>").text(texto));
    return renglon;
  }

  // Crea un botón con una clase para reconocerlo al hacer clic
  function crearBoton(texto, clase) {
    return $("<button type='button'></button>").text(texto).addClass(clase);
  }

  // Vuelve a dibujar todo (se usa después de cada cambio)
  function mostrarTodo() {
    mostrarPropuestas();
    mostrarLugares();
    mostrarCategorias();
  }


  // ============================================================
  // 2. PROPUESTAS: aceptar o rechazar
  // ============================================================

  // Las propuestas enviadas antes no tenían id: se lo ponemos
  function ponerIdPropuestas() {
    let propuestas = leerLista("propuestas");
    for (let i = 0; i < propuestas.length; i++) {
      if (!propuestas[i].id) {
        propuestas[i].id = "propuesta-" + Date.now() + "-" + i;
      }
    }
    guardarLista("propuestas", propuestas);
  }

  // Busca la categoría de una propuesta
  function categoriaDe(propuesta) {
    // Las propuestas nuevas ya la traen
    if (buscarPosicion(categorias, propuesta.categoria) !== -1) {
      return categorias[buscarPosicion(categorias, propuesta.categoria)];
    }

    // Las antiguas solo tienen la subcategoría escrita así: "sala-de-cine"
    let buscada = propuesta.subcategoria.toLowerCase().split("-").join(" ");

    for (let i = 0; i < categorias.length; i++) {
      for (let j = 0; j < categorias[i].subcategorias.length; j++) {
        if (categorias[i].subcategorias[j].toLowerCase() === buscada) {
          return categorias[i];
        }
      }
    }
    return categorias[0];   // si no se encuentra, la primera
  }

  function mostrarPropuestas() {
    let propuestas = leerLista("propuestas");
    $("#lista-propuestas").empty();

    if (propuestas.length === 0) {
      $("#lista-propuestas").append($("<li></li>").text("No hay propuestas pendientes."));
    }

    for (let i = 0; i < propuestas.length; i++) {
      let p = propuestas[i];
      let texto = p.nombre + " — " + categoriaDe(p).nombre + " · zona " + p.zona +
        ". " + p.descripcion + " Dirección: " + p.direccion + ". Fuente: " + p.fuente;

      let renglon = crearRenglon(texto, p.id);
      renglon.append(crearBoton("Aceptar", "aceptar"));
      renglon.append(crearBoton("Rechazar", "rechazar peligro"));
      $("#lista-propuestas").append(renglon);
    }
  }

  // Quita una propuesta de la lista guardada
  function quitarPropuesta(id) {
    let propuestas = leerLista("propuestas");
    propuestas.splice(buscarPosicion(propuestas, id), 1);   // splice borra 1 elemento
    guardarLista("propuestas", propuestas);
  }

  // ACEPTAR: la propuesta se convierte en un lugar
  $("#lista-propuestas").on("click", ".aceptar", function () {
    let id = $(this).closest("li").attr("data-id");
    let propuestas = leerLista("propuestas");
    let p = propuestas[buscarPosicion(propuestas, id)];
    let categoria = categoriaDe(p);

    // La zona se escribe con mayúscula: "norte" -> "Norte"
    let zona = "Zona " + p.zona.charAt(0).toUpperCase() + p.zona.slice(1);

    // Si no mandaron foto, usamos una ilustración
    let fotos = ["img/orientacion-1.svg", "img/orientacion-2.svg"];
    if (p.foto !== "") {
      fotos = [p.foto];
    }

    lugares.push({
      id: "lugar-" + Date.now(),
      nombre: p.nombre,
      categoria: categoria.id,
      tipo: categoria.nombre + " · " + zona,
      resumen: p.descripcion,
      detalle: p.descripcion,
      ubicacion: zona + ", Cochabamba. " + p.direccion,
      etiquetas: p.etiquetas,
      fotos: fotos
    });

    guardarLista("lugares", lugares);
    quitarPropuesta(id);
    avisar("Aceptaste \"" + p.nombre + "\". Ya aparece en la página.");
    mostrarTodo();
  });

  // RECHAZAR: la propuesta se borra
  $("#lista-propuestas").on("click", ".rechazar", function () {
    let id = $(this).closest("li").attr("data-id");

    if (confirm("¿Rechazar esta propuesta?")) {
      quitarPropuesta(id);
      avisar("Propuesta rechazada.");
      mostrarTodo();
    }
  });


  // ============================================================
  // 3. LUGARES: crear, leer, actualizar y eliminar
  // ============================================================

  // LEER: muestra la lista de lugares
  function mostrarLugares() {
    $("#lista-admin-lugares").empty();

    for (let i = 0; i < lugares.length; i++) {
      let renglon = crearRenglon(lugares[i].nombre + " (" + lugares[i].categoria + ")", lugares[i].id);
      renglon.append(crearBoton("Editar", "editar secundario"));
      renglon.append(crearBoton("Eliminar", "eliminar peligro"));
      $("#lista-admin-lugares").append(renglon);
    }
  }

  // Llena las listas desplegables y las casillas del formulario
  function prepararFormulario() {
    // Categorías
    $("#admin-categoria").empty();
    for (let i = 0; i < categorias.length; i++) {
      let opcion = $("<option></option>").text(categorias[i].nombre).val(categorias[i].id);
      $("#admin-categoria").append(opcion);
    }

    // Etiquetas: "for in" recorre los nombres de un objeto
    $("#admin-etiquetas").empty();
    for (let clave in nombresEtiquetas) {
      let casilla = $("<input type='checkbox' name='etiqueta'>").val(clave);
      let texto = $("<label></label>").append(casilla).append(" " + nombresEtiquetas[clave]);
      $("#admin-etiquetas").append(texto);
    }

    // Imágenes: las ilustraciones que hay en la carpeta img/
    let imagenes = ["silpancho", "mirador", "museo-valle", "memoria", "feria",
      "molles", "orientacion", "cine", "hostal", "biblioteca"];
    $("#admin-imagen").empty();
    for (let i = 0; i < imagenes.length; i++) {
      $("#admin-imagen").append($("<option></option>").text(imagenes[i]).val(imagenes[i]));
    }
  }

  // Deja el formulario vacío para crear un lugar nuevo
  function limpiarFormulario() {
    $("#form-admin")[0].reset();
    $("#admin-id").val("");
    $("#titulo-form").text("Nuevo lugar");
    $("#admin-imagen option[value=actual]").remove();
  }

  $("#cancelar").click(limpiarFormulario);

  // EDITAR: copia los datos del lugar al formulario
  $("#lista-admin-lugares").on("click", ".editar", function () {
    let id = $(this).closest("li").attr("data-id");
    let lugar = lugares[buscarPosicion(lugares, id)];

    limpiarFormulario();
    $("#titulo-form").text("Editando: " + lugar.nombre);
    $("#admin-id").val(lugar.id);
    $("#admin-nombre").val(lugar.nombre);
    $("#admin-categoria").val(lugar.categoria);
    $("#admin-tipo").val(lugar.tipo);
    $("#admin-resumen").val(lugar.resumen);
    $("#admin-detalle").val(lugar.detalle);
    $("#admin-ubicacion").val(lugar.ubicacion);

    // Marcamos las casillas de sus etiquetas
    $("input[name=etiqueta]").each(function () {
      $(this).prop("checked", lugar.etiquetas.includes($(this).val()));
    });

    // Opción para no cambiar las fotos que ya tiene
    $("#admin-imagen").prepend($("<option value='actual'>Dejar las fotos actuales</option>"));
    $("#admin-imagen").val("actual");

    $("#form-admin")[0].scrollIntoView({ behavior: "smooth" });
  });

  // CREAR o ACTUALIZAR: al enviar el formulario
  $("#form-admin").submit(function (evento) {
    evento.preventDefault();   // evita que se recargue la página

    let etiquetas = [];
    $("input[name=etiqueta]:checked").each(function () {
      etiquetas.push($(this).val());
    });

    let id = $("#admin-id").val();
    let imagen = $("#admin-imagen").val();
    let fotos = ["img/" + imagen + "-1.svg", "img/" + imagen + "-2.svg"];

    if (imagen === "actual") {
      fotos = lugares[buscarPosicion(lugares, id)].fotos;
    }

    let lugar = {
      id: id,
      nombre: $("#admin-nombre").val().trim(),
      categoria: $("#admin-categoria").val(),
      tipo: $("#admin-tipo").val().trim(),
      resumen: $("#admin-resumen").val().trim(),
      detalle: $("#admin-detalle").val().trim(),
      ubicacion: $("#admin-ubicacion").val().trim(),
      etiquetas: etiquetas,
      fotos: fotos
    };

    if (lugar.nombre === "") {
      avisar("Escribe un nombre.");
      return;
    }

    if (id === "") {
      lugar.id = "lugar-" + Date.now();   // CREAR: id nuevo
      lugares.push(lugar);
      avisar("Lugar creado.");
    } else {
      lugares[buscarPosicion(lugares, id)] = lugar;   // ACTUALIZAR: reemplaza
      avisar("Lugar actualizado.");
    }

    guardarLista("lugares", lugares);
    limpiarFormulario();
    mostrarTodo();
  });

  // ELIMINAR un lugar
  $("#lista-admin-lugares").on("click", ".eliminar", function () {
    let id = $(this).closest("li").attr("data-id");
    let posicion = buscarPosicion(lugares, id);

    if (confirm("¿Eliminar \"" + lugares[posicion].nombre + "\"?")) {
      lugares.splice(posicion, 1);
      guardarLista("lugares", lugares);
      localStorage.removeItem("resenas-" + id);   // también sus reseñas
      limpiarFormulario();
      avisar("Lugar eliminado.");
      mostrarTodo();
    }
  });


  // ============================================================
  // 4. CATEGORÍAS: crear, leer, actualizar y eliminar
  // ============================================================

  // Cuenta los lugares de una categoría
  function contarLugares(idCategoria) {
    let total = 0;
    for (let i = 0; i < lugares.length; i++) {
      if (lugares[i].categoria === idCategoria) {
        total = total + 1;
      }
    }
    return total;
  }

  function mostrarCategorias() {
    $("#lista-categorias").empty();

    for (let i = 0; i < categorias.length; i++) {
      let c = categorias[i];
      let texto = c.nombre + " (lugares: " + contarLugares(c.id) + ")";
      let renglon = crearRenglon(texto, c.id);
      renglon.append(crearBoton("Editar", "editar secundario"));
      renglon.append(crearBoton("Eliminar", "eliminar peligro"));
      $("#lista-categorias").append(renglon);
    }
  }

  function limpiarCategoria() {
    $("#form-categoria")[0].reset();
    $("#categoria-id").val("");
    $("#titulo-categoria").text("Nueva categoría");
  }

  $("#cancelar-categoria").click(limpiarCategoria);

  $("#lista-categorias").on("click", ".editar", function () {
    let id = $(this).closest("li").attr("data-id");
    let c = categorias[buscarPosicion(categorias, id)];

    $("#titulo-categoria").text("Editando: " + c.nombre);
    $("#categoria-id").val(c.id);
    $("#categoria-nombre").val(c.nombre);
    $("#categoria-sub").val(c.subcategorias.join(", "));
    $("#form-categoria")[0].scrollIntoView({ behavior: "smooth" });
  });

  $("#form-categoria").submit(function (evento) {
    evento.preventDefault();

    let id = $("#categoria-id").val();
    let nombre = $("#categoria-nombre").val().trim();

    // Separamos las subcategorías por las comas y quitamos las vacías
    let partes = $("#categoria-sub").val().split(",");
    let subcategorias = [];
    for (let i = 0; i < partes.length; i++) {
      if (partes[i].trim() !== "") {
        subcategorias.push(partes[i].trim());
      }
    }
    if (subcategorias.length === 0) {
      subcategorias = ["General"];
    }

    if (nombre === "") {
      avisar("Escribe un nombre para la categoría.");
      return;
    }

    // No puede haber dos categorías con el mismo nombre
    for (let i = 0; i < categorias.length; i++) {
      if (categorias[i].id !== id && categorias[i].nombre.toLowerCase() === nombre.toLowerCase()) {
        avisar("Ya existe la categoría \"" + nombre + "\".");
        return;
      }
    }

    if (id === "") {
      categorias.push({ id: "categoria-" + Date.now(), nombre: nombre, subcategorias: subcategorias });
      avisar("Categoría creada.");
    } else {
      // El id no cambia, así sus lugares la siguen encontrando
      let posicion = buscarPosicion(categorias, id);
      categorias[posicion].nombre = nombre;
      categorias[posicion].subcategorias = subcategorias;
      avisar("Categoría actualizada.");
    }

    guardarLista("categorias", categorias);
    limpiarCategoria();
    prepararFormulario();
    limpiarFormulario();
    mostrarTodo();
  });

  $("#lista-categorias").on("click", ".eliminar", function () {
    let id = $(this).closest("li").attr("data-id");
    let posicion = buscarPosicion(categorias, id);

    // No dejamos lugares sin categoría
    if (contarLugares(id) > 0) {
      avisar("No se puede eliminar: primero mueve o elimina sus lugares.");
      return;
    }
    if (categorias.length === 1) {
      avisar("Debe quedar al menos una categoría.");
      return;
    }

    if (confirm("¿Eliminar la categoría \"" + categorias[posicion].nombre + "\"?")) {
      categorias.splice(posicion, 1);
      guardarLista("categorias", categorias);
      limpiarCategoria();
      prepararFormulario();
      limpiarFormulario();
      avisar("Categoría eliminada.");
      mostrarTodo();
    }
  });


  // ============================================================
  // 5. RESTABLECER E INICIO
  // ============================================================
  $("#restablecer").click(function () {
    if (confirm("Se perderán tus cambios en lugares y categorías. ¿Continuar?")) {
      localStorage.removeItem("lugares");
      localStorage.removeItem("categorias");
      location.reload();   // recarga la página
    }
  });

  ponerIdPropuestas();
  prepararFormulario();
  mostrarTodo();

});
