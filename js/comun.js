// ============================================================
// Funciones que usan la página (app.js) y el admin (admin.js)
// ============================================================

// Lee una lista guardada en localStorage. "clave" es su nombre.
function leerLista(clave) {
  let texto = localStorage.getItem(clave);   // busca el texto guardado

  if (texto === null) {       // null significa que no hay nada guardado
    return [];                // devolvemos una lista vacía
  }

  return JSON.parse(texto);   // convierte el texto otra vez en lista
}

// Guarda una lista con un nombre (clave)
function guardarLista(clave, lista) {
  let texto = JSON.stringify(lista);   // convierte la lista en texto
  localStorage.setItem(clave, texto);  // guarda el texto
}

// Si el admin guardó cambios, se usan esos en vez de los de datos.js
if (localStorage.getItem("lugares") !== null) {
  lugares = leerLista("lugares");
}
if (localStorage.getItem("categorias") !== null) {
  categorias = leerLista("categorias");
}
