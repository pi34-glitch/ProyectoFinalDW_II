// ============================================================
// DATOS DE LOS LUGARES (JavaScript)
// ============================================================
// "lugares" es un ARREGLO (una lista) de OBJETOS.
// Cada objeto { } guarda la información de un lugar.
// app.js recorre esta lista y crea una tarjeta por cada objeto.
// Para agregar un lugar nuevo solo se agrega otro objeto aquí.

let lugares = [
  {
    id: "patio-del-silpancho",
    nombre: "Patio del Silpancho",
    categoria: "gastronomia",
    tipo: "Gastronomía · Comida tradicional · Zona Centro",
    resumen: "Prueba un silpancho en un patio con mesas compartidas.",
    detalle: "Los puestos ofrecen distintas versiones del plato y refrescos de fruta de temporada.",
    ubicacion: "Zona Centro, Cochabamba. Pasaje del Batán, esquina con la plazuela del Trigo.",
    etiquetas: ["patio", "familiar"],
    fotos: ["img/silpancho-1.svg", "img/silpancho-2.svg"]
  },
  {
    id: "mirador-del-tunari",
    nombre: "Mirador del Tunari",
    categoria: "turismo",
    tipo: "Turismo · Mirador · Zona Norte",
    resumen: "Contempla el valle desde un sendero con vista a la cordillera.",
    detalle: "El recorrido pasa por dos descansos antes de llegar al mirador. Lleva agua y protección para el sol.",
    ubicacion: "Zona Norte, Cochabamba. Final de la avenida de las Quewiñas, acceso peatonal.",
    etiquetas: ["aire-libre", "gratis"],
    fotos: ["img/mirador-1.svg", "img/mirador-2.svg"]
  },
  {
    id: "museo-del-valle",
    nombre: "Museo del Valle",
    categoria: "cultura",
    tipo: "Cultura · Museo · Zona Centro",
    resumen: "Conoce las técnicas de las alfareras del valle.",
    detalle: "La visita comienza con una colección de vasijas y termina en el patio, donde se modela la arcilla.",
    ubicacion: "Zona Centro, Cochabamba. Calle del Cántaro, frente a la plazuela de la Arcilla.",
    etiquetas: ["patio", "familiar", "artesania"],
    fotos: ["img/museo-valle-1.svg", "img/museo-valle-2.svg"]
  },
  {
    id: "museo-de-la-memoria-barrial",
    nombre: "Museo de la Memoria Barrial",
    categoria: "cultura",
    tipo: "Cultura · Museo · Zona Oeste",
    resumen: "Explora la historia de los barrios a través de fotografías y relatos.",
    detalle: "En las salas se pueden comparar fotografías antiguas con vistas actuales de las mismas calles.",
    ubicacion: "Zona Oeste, Cochabamba. Pasaje de la Estación, planta baja del centro vecinal.",
    etiquetas: ["gratis", "familiar"],
    fotos: ["img/memoria-1.svg", "img/memoria-2.svg"]
  },
  {
    id: "feria-de-los-artesanos",
    nombre: "Feria de los Artesanos",
    categoria: "comercio",
    tipo: "Comercio · Feria · Zona Sur",
    resumen: "Encuentra tejidos, cerámica y trabajos en cuero de productores locales.",
    detalle: "Los puestos se agrupan por oficio. En el sector de tejidos se pueden conocer los materiales y las técnicas de cada pieza.",
    ubicacion: "Zona Sur, Cochabamba. Plazuela del Telar, ingreso por la calle de los Tejedores.",
    etiquetas: ["aire-libre", "artesania", "gratis"],
    fotos: ["img/feria-1.svg", "img/feria-2.svg"]
  },
  {
    id: "circuito-de-los-molles",
    nombre: "Circuito de los Molles",
    categoria: "deporte",
    tipo: "Deporte · Circuito deportivo · Zona Este",
    resumen: "Sal a caminar o correr entre molles y áreas de descanso.",
    detalle: "El circuito tiene un tramo corto para caminatas en familia y otro más largo para correr.",
    ubicacion: "Zona Este, Cochabamba. Parque de los Molles, acceso por el lado este.",
    etiquetas: ["aire-libre", "familiar", "gratis"],
    fotos: ["img/molles-1.svg", "img/molles-2.svg"]
  },
  {
    id: "punto-de-orientacion-del-valle",
    nombre: "Punto de Orientación del Valle",
    categoria: "servicios",
    tipo: "Servicios · Punto de información · Zona Centro",
    resumen: "Planifica un recorrido por los barrios de Cochabamba.",
    detalle: "Consulta mapas de recorridos a pie y combina paradas culturales y gastronómicas en el mismo barrio.",
    ubicacion: "Zona Centro, Cochabamba. Galería del Valle, junto al ingreso principal.",
    etiquetas: ["gratis"],
    fotos: ["img/orientacion-1.svg", "img/orientacion-2.svg"]
  },
  {
    id: "cine-la-estrella",
    nombre: "Cine La Estrella",
    categoria: "cine",
    tipo: "Cine · Sala de cine · Zona Norte",
    resumen: "Disfruta una película en una sala de barrio.",
    detalle: "Tiene una sala con funciones por la tarde y un puesto de pipocas en la entrada.",
    ubicacion: "Zona Norte, Cochabamba. Avenida de los Luceros, frente a la plazuela del Farol.",
    etiquetas: ["familiar"],
    fotos: ["img/cine-1.svg", "img/cine-2.svg"]
  },
  {
    id: "hostal-el-molino",
    nombre: "Hostal El Molino",
    categoria: "hoteles",
    tipo: "Hoteles · Hostal · Zona Sur",
    resumen: "Descansa en habitaciones alrededor de un patio con plantas.",
    detalle: "Ofrece habitaciones sencillas y un patio común para desayunar.",
    ubicacion: "Zona Sur, Cochabamba. Calle de la Rueda, a media cuadra del canal.",
    etiquetas: ["patio", "familiar"],
    fotos: ["img/hostal-1.svg", "img/hostal-2.svg"]
  },
  {
    id: "biblioteca-del-barrio",
    nombre: "Biblioteca del Barrio",
    categoria: "educacion",
    tipo: "Educación · Biblioteca · Zona Este",
    resumen: "Lee y estudia en una sala tranquila sin pagar entrada.",
    detalle: "Cuenta con mesas de estudio, estantes de libros y un rincón de lectura infantil.",
    ubicacion: "Zona Este, Cochabamba. Pasaje del Cuaderno, junto a la sede vecinal.",
    etiquetas: ["gratis", "familiar"],
    fotos: ["img/biblioteca-1.svg", "img/biblioteca-2.svg"]
  }
];

// Categorías iniciales. "id" es el nombre corto (sin tildes ni espacios),
// "nombre" es lo que se ve en el menú y "subcategorias" sale en el formulario.
let categorias = [
  { id: "gastronomia", nombre: "Comida", subcategorias: ["Comida tradicional", "Cafetería"] },
  { id: "turismo", nombre: "Lugares Tur.", subcategorias: ["Mirador", "Parque"] },
  { id: "cultura", nombre: "Cultura", subcategorias: ["Museo", "Teatro"] },
  { id: "comercio", nombre: "Comercio", subcategorias: ["Feria", "Mercado"] },
  { id: "deporte", nombre: "Deportes", subcategorias: ["Circuito deportivo", "Cancha"] },
  { id: "servicios", nombre: "Servicios", subcategorias: ["Punto de información", "Alquiler de bicicletas"] },
  { id: "cine", nombre: "Cine", subcategorias: ["Sala de cine", "Autocine"] },
  { id: "hoteles", nombre: "Hoteles", subcategorias: ["Hotel", "Hostal"] },
  { id: "educacion", nombre: "Educación", subcategorias: ["Biblioteca", "Centro de estudios"] }
];

// Texto que se muestra para cada etiqueta
const nombresEtiquetas = {
  "patio": "Patio",
  "aire-libre": "Al aire libre",
  "familiar": "En familia",
  "gratis": "Entrada libre",
  "artesania": "Artesanía"
};
