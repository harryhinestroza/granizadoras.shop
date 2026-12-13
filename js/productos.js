/* =====================================================================
   CATÁLOGO DE LA TIENDA — edita aquí productos, precios y existencias.
   Precios = precio del proveedor + 20 %, redondeado hacia arriba a los $100.
   Para cambiar el margen de todos los productos, cambia MARGEN.
   - base: precio del proveedor (sin margen). El precio de venta se calcula solo.
   - venta: precio de venta fijo (precio de mercado en Cali); si está, reemplaza el cálculo del margen.
   - presentaciones: tamaños con su propio precio base, ej. [["350 g", 16000], ["1,2 kg", 37500]].
   - sabores: el cliente elige uno en la tarjeta.
   - agotado: true = "Agotado".  alcohol: true = pide confirmar mayoría de edad.
   - minimo: cantidad mínima por pedido.
   - foto: ruta de la foto.  destacado: sale en "Productos destacados".
   ===================================================================== */
const MARGEN = 0.20;
const precioVenta = base => base == null ? null : Math.ceil(base * (1 + MARGEN) / 100) * 100;

const CATEGORIAS = [
  { id: "licor",       nombre: "Bases con licor" },
  { id: "cremosos",    nombre: "Cremosos con licor" },
  { id: "sinlicor",    nombre: "Bases sin licor" },
  { id: "sachets",     nombre: "Sachets listos" },
  { id: "perlas",      nombre: "Perlas explosivas" },
  { id: "siropes",     nombre: "Siropes y bases cítricas" },
  { id: "michelar",    nombre: "Sales y azúcares" },
  { id: "toppings",    nombre: "Toppings y dulcería" },
  { id: "shots",       nombre: "Extra shots" },
  { id: "desechables", nombre: "Vasos, pitillos y accesorios" }
];

const F = n => "img/productos/" + n + ".webp";
const BB = n => "img/productos/bb-" + n + ".webp";
const PRODUCTOS = [];
const add = p => PRODUCTOS.push(p);

/* ---------- Bases con licor 6 L (un producto por sabor) ---------- */
const LICOR_6L = [
  ["morazul", "Morazul con vodka"], ["caipirinha", "Caipiriña con ron (lima limón)"], ["chiclet", "Chiclet con vodka"],
  ["california", "California con champaña"], ["cocoloco", "Coco Loco (vodka, tequila y ron)"],
  ["lulo", "Lulo con tequila"], ["maitai", "Mai Tai (mandarina, coco y ron)"], ["limonada-cereza", "Limonada cereza con ron"],
  ["daiquiri", "Daiquiri con ron"], ["jagger", "Jagger Bull"], ["gintonic", "Gin Tonic"], ["kiwi", "Kiwi limón con tequila"],
  ["mango-biche", "Mango biche con tequila"], ["margarita", "Margarita (tequila, triple sec y limón)"],
  ["manhattan", "Manhattan (sandía, fresa y whisky)"], ["maracuya-coco", "Maracuyá coco con ron y vodka"],
  ["limonada-coco", "Limonada de coco con tequila"], ["nuvo", "Nuvo Tussi con vodka"], ["melocoton", "Melocotón con ron"],
  ["manzana-verde", "Manzana verde con tequila"], ["mojito", "Mojito (ron, limón y menta)"],
  ["smirnoff-lulo", "Smirnoff lulo con vodka"], ["uva-ginebra", "Uva con ginebra"], ["smirnoff-blanco", "Smirnoff blanco con vodka"],
  ["sex-on-the-beach", "Sex on the Beach (melocotón y naranja)"], ["smirnoff-cereza", "Smirnoff cereza con vodka"],
  ["tom-collins", "Tom Collins (cereza, fresa, ginebra y ron)"],
  ["bbb-fresa", "BonBonBum fresa con whisky"], ["bbb-amarillo", "BonBonBum amarillo con whisky"],
  ["bbb-azul", "BonBonBum azul con whisky"], ["bbb-morado", "BonBonBum morado con whisky"],
  ["banana-frozen", "Banana Frozen con ron blanco"], ["bacardi-amarillo", "Bacardí amarillo (piña, maracuyá y manzana)"],
  ["cosmopolitan", "Cosmopolitan con vodka"], ["frutos-verdes", "Frutos verdes con tequila"], ["cuba-libre", "Cuba Libre"],
  ["corazonada", "Corazonada con ron añejo"], ["chucky-boom", "Chucky Boom (tequila y anís)"], ["deyavu", "Deyavú (vodka, mango y piña)"],
  ["derby", "Derby (ginebra, melocotón y menta)"], ["dirty-martini", "Dirty Martini"], ["french-martini", "French Martini"],
  ["magic-garden", "Magic Garden (vodka, mango y maracuyá)"], ["kamikaze", "Kamikaze"], ["cosa-rosa", "La Cosa Rosa (Nuvo, coco y cereza)"],
  ["mimosa", "Mimosa (champaña y naranja)"], ["nueva-ola", "Nueva Ola (ginebra y whisky)"], ["babalu", "Babalú (whisky y tequila)"],
  ["perla-negra", "Perla Negra (vodka y ron)"], ["nerds", "Nerds con whisky"], ["ojo-diablo", "Ojo de Diablo"],
  ["beso-negro", "Beso Negro (whisky y ron)"], ["paradise", "Paradise (brandy y ginebra)"], ["pasion-ibiza", "Pasión Ibiza con whisky"],
  ["tequila-sunrise", "Tequila Sunrise"]
];
// Los 10 sabores con licor que se ofrecen (los clásicos más pedidos en fiestas)
const TOP_LICOR = ["margarita", "mojito", "manhattan", "bbb-fresa", "mango-biche", "smirnoff-lulo",
  "daiquiri", "cocoloco", "sex-on-the-beach", "morazul"];
const DEST_LICOR = ["margarita", "manhattan", "bbb-fresa", "mojito"];
LICOR_6L.filter(([id]) => TOP_LICOR.includes(id)).sort((a, b) => TOP_LICOR.indexOf(a[0]) - TOP_LICOR.indexOf(b[0])).forEach(([id, nombre]) => add({
  id: "bb-" + id, cat: "licor", nombre, detalle: "Base para granizadora · rinde 6 L", base: 30000, venta: 60000,
  alcohol: true, destacado: DEST_LICOR.includes(id), foto: BB(id)
}));
add({ id: "four-loko", cat: "licor", nombre: "Four Loko", detalle: "Bolsa de 6 L · 12° de alcohol", base: 35000, alcohol: true,
  sabores: ["Sandía", "Salpicón", "Blueberry", "Uva"], foto: BB("four-loko") });
add({ id: "licor-9l", cat: "licor", nombre: "Cóctel con licor (rinde 9 L)", detalle: "Concentrado 2,7 L + 6,3 L de agua · 13°", base: 54000, alcohol: true,
  sabores: ["Tussy", "Nuvo", "Bonbonbum", "Cherry Mix", "Exótico", "Manhattan", "Bajos Instintos", "Popper", "Mora Azul", "Smirnoff Limón",
    "Four Loko Blue", "Venom", "Caipiriña", "Amsterdam", "Margarita", "Daiquiri", "Mango Biche Fussion", "Smirnoff Lulo"], foto: F("licor-trio") });

/* ---------- Cremosos ---------- */
add({ id: "cremoso-6l-bb", cat: "cremosos", nombre: "Cremoso con licor 6 L", detalle: "Base cremosa para granizadora · rinde 6 L", base: 50000, alcohol: true, destacado: true,
  sabores: ["BonBonBum whisky rojo", "BonBonBum whisky morado", "BonBonBum whisky amarillo", "BonBonBum whisky azul", "Piña colada",
    "Uva ginebra", "Mango tequila", "Baileys (crema de whisky)", "Tussi vodka", "Manzana verde tequila", "Mora azul vodka"], foto: F("cremoso-pie") });
[["yogo-fresa", "Yogo fresa con whisky"], ["yogo-melocoton", "Yogo melocotón (brandy y tequila)"],
 ["yogo-mora", "Yogo mora con vodka"], ["yogo-durazno", "Yogo durazno con vodka"]].forEach(([id, nombre]) =>
  add({ id: "bb-" + id, cat: "cremosos", nombre, detalle: "Cremoso con licor · rinde 6 L", base: 50000, alcohol: true, foto: BB(id) }));
add({ id: "cremoso-9l", cat: "cremosos", nombre: "Cóctel cremoso (rinde 6 L)", detalle: "Concentrado 2,7 L + 3 L de agua · 10° · contiene leche", base: 50000, alcohol: true,
  sabores: ["Baileys (crema de whisky)", "Coco Loco", "Pie de Fresa (bajo pedido)"], foto: F("cremoso-pie") });

/* ---------- Sin licor 8 L ---------- */
const SIN_8L = [
  ["frutos-rojos", "Frutos rojos (con fruta)"], ["frutos-amarillos", "Frutos amarillos (con fruta)"], ["mango-maduro", "Mango maduro (con fruta)"],
  ["mango-biche", "Mango biche (con fruta)"], ["fresa", "Fresa (con fruta)"], ["pina", "Piña (con fruta)"], ["maracuya", "Maracuyá (con fruta)"],
  ["maracumango", "Maracumango (con fruta)"], ["mora", "Mora (con fruta)"], ["lim-cereza", "Limonada cereza"], ["lim-coco", "Limonada de coco"],
  ["sandia-cereza", "Sandía cereza"], ["frambuesa", "Frambuesa"], ["morazul", "Morazul"], ["manzana", "Manzana roja y verde"],
  ["mandarina", "Mandarina"], ["uva", "Uva"], ["coco", "Coco"]
];
// Los 10 sabores sin licor que se ofrecen
const TOP_SIN = ["maracumango", "lim-coco", "mango-biche", "fresa", "maracuya", "frutos-rojos", "lim-cereza", "morazul", "mandarina"];
SIN_8L.push(["bbb-azul", "BonBonBum azul (para niños)"]);
TOP_SIN.push("bbb-azul");
SIN_8L.filter(([id]) => TOP_SIN.includes(id)).sort((a, b) => TOP_SIN.indexOf(a[0]) - TOP_SIN.indexOf(b[0])).forEach(([id, nombre]) => add({
  id: "bbs-" + id, cat: "sinlicor", nombre, detalle: "Base sin licor para granizadora · rinde 8 L", base: 35000, venta: 40000,
  destacado: ["maracumango", "lim-coco"].includes(id), foto: BB("s-" + id)
}));
add({ id: "sinfruta", cat: "sinlicor", nombre: "Concentrado sin licor (rinde 10 L)", detalle: "2.700 g + 7 L de agua · también sirve como sirope", base: 32000,
  sabores: ["Bonbonbum", "Frambuesa", "Manzana Verde", "Mora Azul", "Chicle", "Uva"], foto: F("sinfruta-trio") });
add({ id: "confruta", cat: "sinlicor", nombre: "Concentrado con fruta (rinde 10 L)", detalle: "3.100 g + 7 L de agua · trocitos de fruta", base: 36400,
  sabores: ["Maracumango", "Maracululo", "Maracupiña", "Limonada Cerezada", "Limonada de Coco"], foto: F("confruta-trio") });

/* ---------- Sachets ---------- */
add({ id: "sachet-bb-licor", cat: "sachets", nombre: "Sachet con licor 8 oz", detalle: "Bolsita personal de 250 ml para congelar · pedido mínimo 24", base: 3000, minimo: 24, alcohol: true, foto: BB("sachets") });
add({ id: "sachet-bb-sin", cat: "sachets", nombre: "Sachet sin licor 8 oz", detalle: "Bolsita personal de 250 ml para congelar · pedido mínimo 24", base: 2500, minimo: 24, foto: BB("sachets") });
add({ id: "licor-sachet", cat: "sachets", nombre: "Sachet cóctel con licor 12 oz", detalle: "Listo para servir", base: 3500, alcohol: true,
  sabores: ["Tussy", "Nuvo", "Bonbonbum", "Cherry Mix", "Manhattan", "Mora Azul", "Venom", "Margarita", "Malibú", "Irlandés"], foto: F("licor-sachet-trio") });
add({ id: "sachet-sin", cat: "sachets", nombre: "Sachet granizado sin licor 12 oz", detalle: "Listo para consumir · refrigerado", base: 3300,
  sabores: ["Bonbonbum", "Mora Azul", "Mandarina", "Frambuesa", "Limonada de Sandía", "Limonada de Coco", "Chicle", "Manzana Verde", "Mango Biche", "Maracumango"], foto: F("sachet-sin-trio") });

/* ---------- Perlas explosivas LiquiPops ---------- */
// Los 6 sabores de perlas que se ofrecen
const TOP_PERLAS = ["maracuya", "mango-biche", "blueberry", "sandia", "fresa", "chamoy"];
const POPS_PRES = [["350 g", 16000], ["1,2 kg", 37500], ["3,4 kg", 99000]];
[["maracuya", "Maracuyá"], ["blueberry", "Blueberry"], ["chamoy", "Chamoy (nuevo)"], ["cereza", "Cereza"], ["mango-biche", "Mango biche"],
 ["mango-biche-sal", "Mango biche con sal"], ["fresa", "Fresa"], ["manzana-verde", "Manzana verde"], ["lychee", "Lychee"], ["sandia", "Sandía"],
 ["chicle", "Chicle"], ["ice-pink", "Ice Pink"], ["coco", "Coco"], ["maracuya-sal", "Maracuyá con sal"]
].filter(([id]) => TOP_PERLAS.includes(id)).sort((a, b) => TOP_PERLAS.indexOf(a[0]) - TOP_PERLAS.indexOf(b[0])).forEach(([id, sabor]) => add({
  id: "pops-" + id, cat: "perlas", nombre: "Perlas explosivas " + sabor, detalle: "LiquiPops · porción 30 g · 9 meses de vida útil",
  presentaciones: POPS_PRES, destacado: ["blueberry", "sandia", "mango-biche", "chamoy"].includes(id), foto: F("liquipops-" + id)
}));

/* ---------- Siropes ---------- */
add({ id: "sirope-geniality", cat: "siropes", nombre: "Sirope extraconcentrado Geniality", detalle: "1 L de sirope + 5 L de agua = 15 granizados de 16 oz",
  presentaciones: [["360 ml", 15000], ["1000 ml", 27000]], destacado: true,
  sabores: ["Maracuyá", "Mango biche", "Cereza", "Blueberry", "Fresa", "Sandía", "Manzana verde", "Lychee", "Curazao", "Granadina", "Tamarindo", "Chicle"], foto: F("siropes-geniality") });
add({ id: "sirope-chamoy", cat: "siropes", nombre: "Sirope de chamoy", detalle: "Picoso · para sodas micheladas, granizados y mangonadas",
  presentaciones: [["250 ml", 22000], ["500 ml", 35000], ["1000 ml", 55000]], foto: F("sirope-chamoy") });
add({ id: "escarchador", cat: "siropes", nombre: "Jarabe escarchador neutro", detalle: "Para pegar la sal o el azúcar al borde del vaso",
  presentaciones: [["360 ml", 12000], ["1000 ml", 24000]], foto: F("siropes-geniality") });
add({ id: "liquimon", cat: "siropes", nombre: "Base cítrica Liquimon", detalle: "Toque acidito para sodas, granizados y cócteles",
  presentaciones: [["500 ml", 16000], ["1000 ml", 30000]], foto: F("liquimon") });

/* ---------- Sales y azúcares ---------- */
add({ id: "azucar-escarchar", cat: "michelar", nombre: "Azúcar de sabores para escarchar", detalle: "500 g alcanza para 100 escarchados",
  presentaciones: [["250 g", 13000], ["500 g", 18900]], sabores: ["Cereza", "Maracuyá", "Sandía", "Mango biche", "Chicle", "Blueberry"], foto: F("azucar-escarchar") });
add({ id: "sal-escarchar", cat: "michelar", nombre: "Sal de sabores para escarchar", detalle: "Más resistente a la humedad",
  presentaciones: [["250 g", 13000], ["500 g", 18000]], sabores: ["Sal limón", "Sal maracuyá", "Sal ají", "Sal pimienta"], foto: F("sales-escarchar") });
add({ id: "michelar", cat: "michelar", nombre: "Sal / azúcar para michelar", detalle: "Bajo pedido",
  presentaciones: [["300 g", 11800], ["500 g", 16000], ["1 kg", 28000]],
  sabores: ["Fantasy (dulce)", "Chicle (dulce)", "Mango Pepper (picante)", "Diablo (picante)", "Safaera (ácido)"], foto: F("michelar-hd") });
add({ id: "michelador", cat: "michelar", nombre: "Michelador para bordes de vaso", detalle: "Bandeja de 2 compartimentos", base: 70200, foto: F("michelador") });

/* ---------- Toppings y dulcería ---------- */
add({ id: "dulce-chiclets",  cat: "toppings", nombre: "Mini chiclets", detalle: "Bolsa de 1 kg", base: 27000, foto: F("dulce-chiclets-hd") });
add({ id: "dulce-bombones",  cat: "toppings", nombre: "Bombón 3 Corazones sabor cereza", detalle: "Bolsa x 30 unidades (420 g) · caramelo duro", base: 11900, foto: F("dulce-bombon-corazones") });
add({ id: "dulce-gusanitos", cat: "toppings", nombre: "Gomitas Trululú gusanos ácidos", detalle: "Paquete x 100", base: 9600, foto: F("dulce-trululu-gusanos") });
add({ id: "dulce-cintas",    cat: "toppings", nombre: "Cintas ácidas", detalle: "Caja x 96", base: 22600, foto: F("dulce-cintas-hd") });
add({ id: "dulce-aritos",    cat: "toppings", nombre: "Gomitas aritos", detalle: "Paquete x 100", base: 18900, foto: F("dulce-aritos-hd") });

add({ id: "top-choco-crunch", cat: "toppings", nombre: "Choco Crunch", detalle: "Bolitas crocantes de chocolate para decorar", base: 51800, foto: F("top-choco-crunch") });
add({ id: "top-chips-chocolate", cat: "toppings", nombre: "Chips de chocolate", detalle: "Para decorar granizados cremosos", base: 25000, foto: F("top-chips-chocolate") });
add({ id: "top-grageado", cat: "toppings", nombre: "Grageado de chocolate de colores", detalle: "Topping de colores", base: 42000, foto: F("top-grageado") });
add({ id: "top-gomitas-enchiladas", cat: "toppings", nombre: "Gomitas enchiladas", detalle: "Gomitas con chile · 100 g", base: 10000, foto: F("top-gomitas-enchiladas") });

/* ---------- Extra shots ---------- */
add({ id: "shot-500", cat: "shots", nombre: "Extra shot de licor", detalle: "500 ml · se mezcla con el granizado terminado", base: 17300, alcohol: true,
  sabores: ["Whisky", "Ron", "Tequila", "Vodka"], foto: F("shot") });

/* ---------- Vasos, pitillos y accesorios ---------- */
add({ id: "vaso-gold-marcado", cat: "desechables", nombre: "Vaso Gold marcado 16 oz", detalle: "Paquete x 50 unidades", base: 40000, destacado: true, foto: F("vaso-gold-marcado") });
add({ id: "vaso-gold", cat: "desechables", nombre: "Vaso Gold", detalle: "Paquete x 50 unidades",
  presentaciones: [["12 oz", 21600], ["14 oz", 23600], ["16 oz", 24500]], foto: F("vasos-plasticos-hd") });
add({ id: "tapa-domo", cat: "desechables", nombre: "Tapa domo", detalle: "Paquete x 50 unidades", base: 17700, foto: F("tapa-domo-hd") });
add({ id: "vaso-sencillo-10", cat: "desechables", nombre: "Vaso sencillo 10 oz", detalle: "Paquete x 50 unidades", base: 4500, foto: F("vasos-plasticos-hd") });
add({ id: "vaso-icopor", cat: "desechables", nombre: "Vaso de icopor", detalle: "Paquete x 20 unidades",
  presentaciones: [["12 oz", 5300], ["14 oz", 6700]], foto: F("vasos-blancos-hd") });
add({ id: "pitillos-10mm", cat: "desechables", nombre: "Pitillos 10 mm para perlas", detalle: "Paquete x 250 unidades", base: 26500, foto: F("pitillos-10mm") });
add({ id: "pitillo-cuchara", cat: "desechables", nombre: "Pitillos tipo cuchara", detalle: "Paquete x 200 unidades", base: 28100, foto: F("pitillos-hd") });
add({ id: "copa-medidora", cat: "desechables", nombre: "Copa medidora (jigger)", detalle: "1 oz x 2 oz", base: 15000, foto: F("copa-medidora") });
add({ id: "cuchara-coctelera", cat: "desechables", nombre: "Cuchara coctelera", detalle: "Acero inoxidable", base: 19000, foto: F("cuchara-coctelera") });

/* Precio de venta calculado (no editar) */
PRODUCTOS.forEach(p => {
  if (p.presentaciones) {
    p.presentaciones = p.presentaciones.map(([nombre, base]) => ({ nombre, precio: precioVenta(base) }));
    p.precio = p.presentaciones[0].precio;
  } else {
    p.precio = p.venta ?? precioVenta(p.base);
  }
});

/* Los pedidos de la tienda salen por WhatsApp, y la Política de Comercio de WhatsApp
   prohíbe vender alcohol. Mientras VENDER_ALCOHOL sea false, los productos con alcohol
   no se muestran y las categorías que quedan vacías desaparecen. */
const VENDER_ALCOHOL = true;   // dueño 26/10: se muestran en la tienda; los anuncios de Meta no mencionan alcohol
if (!VENDER_ALCOHOL) {
  for (let i = PRODUCTOS.length - 1; i >= 0; i--) if (PRODUCTOS[i].alcohol) PRODUCTOS.splice(i, 1);
  for (let i = CATEGORIAS.length - 1; i >= 0; i--)
    if (!PRODUCTOS.some(p => p.cat === CATEGORIAS[i].id)) CATEGORIAS.splice(i, 1);
}
