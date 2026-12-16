// Dinamismo del navbar (jQuery, igual que en la clase)
$(function () {
  const $enlaces = $("nav a[href^='#']");

  // Marca un enlace como activo (los que apuntan a la misma sección también)
  function activar(href) {
    $enlaces.removeClass("activo").removeAttr("aria-current");
    $enlaces.filter("[href='" + href + "']").addClass("activo").attr("aria-current", "true");
  }

  // Hover: efecto al entrar/salir con el mouse
  $enlaces.mouseenter(function () {
    $(this).addClass("resaltado");
  });
  $enlaces.mouseleave(function () {
    $(this).removeClass("resaltado");
  });

  // Clic: desplazamiento suave y enlace activo
  $enlaces.click(function (event) {
    const destino = $($(this).attr("href"));
    if (!destino.length) return;
    event.preventDefault();
    $("html, body").animate({ scrollTop: destino.offset().top - 10 }, 400);
    activar($(this).attr("href"));
  });

  // Scroll: el enlace activo cambia según la sección visible
  $(window).scroll(function () {
    const posicion = $(window).scrollTop() + 80;
    let actual = null;
    $("main > section").each(function () {
      if ($(this).offset().top <= posicion) actual = "#" + this.id;
    });
    if (actual) activar(actual);
  });

  // Navbar fijo con sombra al bajar
  $(window).scroll(function () {
    $("header").toggleClass("con-sombra", $(window).scrollTop() > 20);
  });
});
