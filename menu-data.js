// =====================================================================
//  MENÚ DE GIL'S RESTAURANT — edita aquí platillos y precios.
//  La página web, el menú digital y el menú PDF (menu-pdf.html) leen
//  este mismo archivo. Para regenerar el PDF:  node herramientas/generar-pdf.js
//  p: null  → se muestra "Preguntar" (sin precio fijo).
// =====================================================================
window.GILS = {
  nombre: "Gil's",
  subtitulo: "Restaurant",
  desde: 1977,
  ciudad: "Gómez Palacio, Durango",
  direccion: "Av. Victoria 277, Zona Centro, Gómez Palacio, Dgo.",
  telefono: "871 715 1541",
  telefonoLink: "+528717151541",
  whatsapp: "528717151541",
  facebook: "https://www.facebook.com/share/1CpEditjZR/",
  horario: [
    ["Lunes a Sábado", "8:00 – 23:00"],
    ["Domingo", "8:00 – 17:00"]
  ],
  mapa: "https://www.google.com/maps/search/?api=1&query=Av.+Victoria+277+Centro+G%C3%B3mez+Palacio+Durango",

  categorias: [
    {
      id: "tacos", nombre: "Tacos", icono: "🌮",
      nota: "De nuestra parrilla · Tortilla de maíz o harina · La orden mixta se cobra como media orden cada una",
      items: [
        { n: "Tacos de Carne Asada (4)", d: "Orden tradicional de bisteck", p: 165, tag: "Favorito", foto: "img/platillos/tacos-asada.jpg" },
        { n: "Tacos de Arrachera (4)", d: "Orden tradicional", p: 199 },
        { n: "Tacos de Top Sirloin (4)", d: "Orden tradicional", p: 180 },
        { n: "Media Orden Bisteck (2)", d: "2 tacos de bisteck", p: 115 },
        { n: "Media Orden Arrachera (2)", d: "2 tacos de arrachera", p: 135 },
        { n: "Media Orden Sirloin (2)", d: "2 tacos de sirloin", p: 130 }
      ]
    },
    {
      id: "cortes", nombre: "Cortes", icono: "🥩",
      nota: "Todos los cortes son de 300 g · Con frijoles charros, ensalada, ½ pza. de quesadilla y cebolla asada",
      items: [
        { n: "Club Steak", d: "Corte de 300 g", p: 315 },
        { n: "T-Bone", d: "Corte de 300 g", p: 315 },
        { n: "Arrachera", d: "Corte de 300 g", p: 340, tag: "Favorito", foto: "img/platillos/arrachera.jpg" },
        { n: "Rib-Eye", d: "Corte de 300 g", p: 395 },
        { n: "Costillas Short Rib", d: "Corte de 300 g", p: 295 }
      ]
    },
    {
      id: "parrilladas", nombre: "Parrilladas", icono: "🔥",
      nota: "300 g · Acompañadas con pimiento morrón, cebolla y tocino · Para 2 personas",
      items: [
        { n: "Parrillada de Bisteck", d: "Para 2 personas", p: 348 },
        { n: "Parrillada de Sirloin", d: "Para 2 personas", p: 385 },
        { n: "Parrillada de Arrachera", d: "Para 2 personas", p: 395, tag: "Para compartir", foto: "img/platillos/parrillada.jpg" }
      ]
    },
    {
      id: "kilos", nombre: "Los Kilos", icono: "⚖️",
      nota: "Para 4 personas · Cada kilo incluye 4 porciones de frijoles charros, 20 tortillas de maíz, cebollas asadas, salsas y totopos",
      items: [
        { n: "Kilo de Bisteck", d: "Para 4 personas", p: 595 },
        { n: "Kilo de Sirloin", d: "Para 4 personas", p: 655 },
        { n: "Kilo de Costilla", d: "Para 4 personas", p: 620 },
        { n: "Kilo de Arrachera", d: "Para 4 personas", p: 690 }
      ]
    },
    {
      id: "medios", nombre: "Los ½ Kilos", icono: "⚖️",
      nota: "Para 2 personas · Incluye 2 porciones de frijoles charros, 10 tortillas de maíz, cebollas asadas, salsas y totopos",
      items: [
        { n: "½ Kilo de Bisteck", d: "Para 2 personas", p: 340 },
        { n: "½ Kilo de Sirloin", d: "Para 2 personas", p: 435 },
        { n: "½ Kilo de Costilla", d: "Para 2 personas", p: 425 },
        { n: "½ Kilo de Arrachera", d: "Para 2 personas", p: 450 }
      ]
    },
    {
      id: "llevar", nombre: "Para Llevar", icono: "🛍️",
      nota: "Kilo: ½ litro de frijoles charros, 20 tortillas, salsas, cebollas asadas y 1 refresco de 2 L por kilo · ½ Kilo: 2 porciones de frijoles charros, 10 tortillas, salsas y cebollas asadas",
      items: [
        { n: "Kilo de Arrachera (para llevar)", d: "Incluye refresco de 2 litros", p: 615 },
        { n: "Kilo de Bisteck (para llevar)", d: "Incluye refresco de 2 litros", p: 510 },
        { n: "Kilo de Sirloin (para llevar)", d: "Incluye refresco de 2 litros", p: 570 },
        { n: "Kilo de Costilla (para llevar)", d: "Incluye refresco de 2 litros", p: 530 },
        { n: "½ Kilo de Arrachera (para llevar)", d: "Frijoles, tortillas, salsas y cebollas", p: 419 },
        { n: "½ Kilo de Bisteck (para llevar)", d: "Frijoles, tortillas, salsas y cebollas", p: 370 },
        { n: "½ Kilo de Sirloin (para llevar)", d: "Frijoles, tortillas, salsas y cebollas", p: 395 },
        { n: "½ Kilo de Costilla (para llevar)", d: "Frijoles, tortillas, salsas y cebollas", p: 385 }
      ]
    },
    {
      id: "quesos", nombre: "Los Quesos", icono: "🧀",
      nota: "Queso fundido con sus tortillas de harina y maíz",
      items: [
        { n: "Zopilotas (3)", d: "Maíz o harina · Acompañadas de ensalada California", p: 270 },
        { n: "Quesadillas (3)", d: "Maíz o harina · Acompañadas de ensalada California", p: 170 },
        { n: "Queso Fundido con Chorizo", d: "Con tortillas de harina y maíz", p: 255 },
        { n: "Queso Fundido Natural", d: "Con tortillas de harina y maíz", p: 185 },
        { n: "Queso Fundido con Rajas", d: "Con tortillas de harina y maíz", p: 198 },
        { n: "Queso Fundido con Tocino", d: "Con tortillas de harina y maíz", p: 210 },
        { n: "Extra para Queso Fundido", d: "Ingrediente adicional", p: 45 }
      ]
    },
    {
      id: "hamburguesas", nombre: "Hamburguesas", icono: "🍔",
      nota: "",
      items: [
        { n: "Hamburguesa", d: "Con queso y tocino", p: 98 },
        { n: "Hamburguesa con Papas", d: "Con papas a la francesa", p: 125 },
        { n: "Carne Extra p/ Hamburguesa", d: "", p: 37 }
      ]
    },
    {
      id: "acompanar", nombre: "Para Acompañar", icono: "🥗",
      nota: "",
      items: [
        { n: "Ensalada California", d: "Brócoli, zanahoria, pepino, tomate y lechuga", p: 88 },
        { n: "Guacamole con Totopos", d: "", p: 98 },
        { n: "Frijoles Charros", d: "", p: 38 },
        { n: "Papa Asada", d: "Con queso asadero y mantequilla", p: 99 },
        { n: "Papa Asada con Carne", d: "Con queso asadero y mantequilla", p: 130 },
        { n: "Papas a la Francesa", d: "", p: 68 }
      ]
    },
    {
      id: "bebidas", nombre: "Bebidas", icono: "🥤",
      nota: "",
      items: [
        { n: "Refresco", d: "Coca-Cola, Sprite, Sidral, Fanta, Fresca", p: 34 },
        { n: "Refresco Desechable", d: "Normal o light", p: 40 },
        { n: "Agua Mineral", d: "", p: 34 },
        { n: "Agua Embotellada", d: "", p: 28 },
        { n: "Limonada Natural (vaso)", d: "", p: 35 },
        { n: "Limonada Mineral (vaso)", d: "", p: 42 },
        { n: "Jarra Limonada Natural", d: "", p: 128 },
        { n: "Jarra Limonada Mineral", d: "", p: 138 },
        { n: "Nescafé", d: "", p: 30 }
      ]
    },
    {
      id: "cervezas", nombre: "Cervezas", icono: "🍺",
      nota: "",
      items: [
        { n: "Modelo (bote)", d: "", p: 39 },
        { n: "Corona", d: "", p: 38 },
        { n: "Victoria", d: "", p: 38 },
        { n: "Clamacheve", d: "", p: 86 },
        { n: "Vaso Michelado", d: "", p: 35 }
      ]
    },
    {
      id: "postres", nombre: "Postres", icono: "🍮",
      nota: "Pregunta por el precio a tu mesero",
      items: [
        { n: "Pastel", d: "", p: null },
        { n: "Flan Napolitano", d: "", p: null },
        { n: "Pay de Queso", d: "Casero", p: null }
      ]
    },
    {
      id: "extras", nombre: "Extras", icono: "➕",
      nota: "",
      items: [
        { n: "Orden de Tortillas de Maíz", d: "", p: 22 },
        { n: "Orden de Tortillas de Harina", d: "", p: 28 },
        { n: "Orden de Totopos Extra", d: "", p: 20 }
      ]
    }
  ]
};
