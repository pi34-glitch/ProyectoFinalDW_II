  // ============================================================
  // 1. FILTRAR POR CATEGORÍA (header) Y POR ETIQUETA
  // ============================================================
  // Texto que se muestra en cada etiqueta
  const nombres = {
    "patio": "Patio",
    "aire-libre": "Al aire libre",
    "familiar": "En familia",
    "gratis": "Entrada libre",
    "artesania": "Artesanía"
  };

  let categoria = "";   // "" significa todas las categorías
  let ocultas = [];     // etiquetas que el usuario no quiere ver

  // Tarjetas que pertenecen a la categoría elegida
  function tarjetasDeCategoria() {
    let tarjetas = $("#lista-lugares article");
    if (categoria === "") {
      return tarjetas;
    }
    return tarjetas.filter("[data-categoria='" + categoria + "']");
  }

  // Crea solo las etiquetas que existen en esa categoría
  function crearEtiquetas() {
    let etiquetas = [];
    tarjetasDeCategoria().each(function () {
      $(this).data("etiquetas").split(" ").forEach(function (etiqueta) {
        if (!etiquetas.includes(etiqueta)) {
          etiquetas.push(etiqueta);
        }
      });
    });

    $("#filtro-etiquetas").empty();
    etiquetas.forEach(function (etiqueta) {
      $("<button>", {
        type: "button",
        class: "etiqueta",
        "data-etiqueta": etiqueta,
        "aria-pressed": "false",
        text: nombres[etiqueta] || etiqueta
      }).appendTo("#filtro-etiquetas");
    });
  }

  function filtrar() {
    let visibles = tarjetasDeCategoria().filter(function () {
      // Se oculta si tiene al menos una etiqueta marcada
      return !$(this).data("etiquetas").split(" ").some(function (etiqueta) {
        return ocultas.includes(etiqueta);
      });
    });

    $("#lista-lugares article").not(visibles).stop(true, true).hide();
    visibles.stop(true, true).fadeIn(300);

    let total = visibles.length;
    $("#resultados").text(total === 1 ? "1 lugar" : total + " lugares");
    $("#sin-resultados").prop("hidden", total > 0);
  }

  // Botones del header: cambian la categoría y las etiquetas
  $("header a[data-categoria]").click(function (evento) {
    evento.preventDefault();
    categoria = $(this).attr("data-categoria");
    ocultas = [];
    $("header a[data-categoria]").removeClass("activa");
    $(this).addClass("activa");
    crearEtiquetas();
    filtrar();
    $("#filtros")[0].scrollIntoView({ behavior: "smooth" });
  });

  // Clic en una etiqueta (se usa "on" porque los botones se crean con JS)
  $("#filtro-etiquetas").on("click", ".etiqueta", function () {
    let etiqueta = $(this).attr("data-etiqueta");
    if (ocultas.includes(etiqueta)) {
      ocultas = ocultas.filter(function (e) { return e !== etiqueta; });
    } else {
      ocultas.push(etiqueta);
    }
    $(this).attr("aria-pressed", ocultas.includes(etiqueta));
    filtrar();
  });

  $("#mostrar-todos").click(function () {
    ocultas = [];
    $(".etiqueta").attr("aria-pressed", "false");
    filtrar();
  });

  crearEtiquetas();   // etiquetas iniciales (todas)
