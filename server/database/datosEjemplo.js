// Datos de ejemplo (los mismos del frontend en modo simulado)
const FOTOS = {
  taza: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Handmade_Ceramic_Mugs_%28made_and_photographed_by_Liina_Potter%29.jpg/960px-Handmade_Ceramic_Mugs_%28made_and_photographed_by_Liina_Potter%29.jpg',
  platos: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Uzbek_pottery.jpg/960px-Uzbek_pottery.jpg',
  poncho: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Poncho_MET_DP137349.jpg/960px-Poncho_MET_DP137349.jpg',
  manta: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Blanket_%28AM_1931.509-5%29.jpg/960px-Blanket_%28AM_1931.509-5%29.jpg',
  collar: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Lapis_lazuli_necklace_and_silver_clasp.jpg',
  aros: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Handmade_earring.JPG',
  tabla: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Wooden_cutting_board_2017.jpg/960px-Wooden_cutting_board_2017.jpg',
  cuchara: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Wooden_Spoons_carved_by_Adrianus_Koelewjin_in_WW2.jpg/960px-Wooden_Spoons_carved_by_Adrianus_Koelewjin_in_WW2.jpg',
  billetera: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/960px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg',
  cinturon: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Leather_belt_%26_buckle.jpg/960px-Leather_belt_%26_buckle.jpg',
  mermelada: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Blackberry_jam.jpg/960px-Blackberry_jam.jpg',
  miel: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Honey_jars.jpg/960px-Honey_jars.jpg',
};

const USUARIOS = [
  { nombre: 'María Pérez', email: 'demo@artelocal.cl', password: 'demo1234', ciudad: 'Valparaíso', telefono: '+56912345678' },
  { nombre: 'Tomás Rojas', email: 'tomas@artelocal.cl', password: 'tomas1234', ciudad: 'Chiloé', telefono: '+56987654321' },
  { nombre: 'Camila Soto', email: 'camila@artelocal.cl', password: 'camila1234', ciudad: 'Santiago', telefono: '+56955551234' },
];

const CATEGORIAS = [
  ['Cerámica', 'Tazas, platos, maceteros y piezas de arcilla'],
  ['Textil', 'Tejidos, ponchos, mantas y accesorios'],
  ['Joyería', 'Collares, aros y accesorios hechos a mano'],
  ['Madera', 'Utensilios y objetos tallados en madera'],
  ['Cuero', 'Billeteras, cinturones y bolsos'],
  ['Alimentos', 'Conservas, mermeladas y productos gourmet locales'],
];

// [índice de usuario, índice de categoría, título, descripción, precio, stock, clave de foto]
const PUBLICACIONES = [
  [0, 0, 'Taza de cerámica esmaltada', 'Hecha a mano en torno, esmalte azul. Apta para lavavajillas, 350 ml.', 12000, 5, 'taza'],
  [0, 0, 'Set de platos de greda', 'Cuatro platos de greda cocida, ideales para servir en la mesa.', 28000, 3, 'platos'],
  [1, 1, 'Poncho de lana de oveja', 'Poncho tejido a telar con lana natural de Chiloé. Talla única.', 45000, 2, 'poncho'],
  [1, 1, 'Manta tejida a mano', 'Manta de lana teñida con tintes naturales, 150 x 200 cm.', 38000, 4, 'manta'],
  [2, 2, 'Collar de plata y lapislázuli', 'Collar artesanal con piedra de lapislázuli y cadena de plata 925.', 32000, 6, 'collar'],
  [2, 2, 'Aros de cobre martillado', 'Aros livianos de cobre martillado, hipoalergénicos.', 9500, 10, 'aros'],
  [1, 3, 'Tabla de picar de roble', 'Tabla de roble macizo con aceite mineral apto para alimentos.', 18000, 7, 'tabla'],
  [1, 3, 'Cuchara tallada en madera', 'Cuchara de madera de lenga tallada a mano.', 4500, 15, 'cuchara'],
  [2, 4, 'Billetera de cuero vegetal', 'Billetera cosida a mano con cuero curtido vegetal.', 22000, 8, 'billetera'],
  [0, 4, 'Cinturón de cuero trenzado', 'Cinturón trenzado a mano con hebilla de bronce.', 16000, 5, 'cinturon'],
  [0, 5, 'Mermelada de mora silvestre', 'Frasco de 300 g, sin conservantes, receta de campo.', 5500, 20, 'mermelada'],
  [2, 5, 'Miel de ulmo', 'Miel pura de ulmo, frasco de 500 g.', 8900, 12, 'miel'],
];

module.exports = { FOTOS, USUARIOS, CATEGORIAS, PUBLICACIONES };
