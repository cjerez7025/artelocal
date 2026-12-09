// Servidor simulado: responde igual que el contrato de la API REST del Hito 1
// (rutas, request y response). Guarda los datos en localStorage.
// Se usa mientras no exista el backend (Hito 3): ver VITE_USE_MOCK en .env.

const KEY = 'artelocal_mock_db_v3';
const ahora = () => new Date().toISOString();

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

// Fotos de Wikimedia Commons (licencias libres); si alguna no carga, la interfaz muestra la ilustración de la categoría
const img = (clave) => FOTOS[clave] ?? null;

function semilla() {
  const usuarios = [
    { id: 1, nombre: 'María Pérez', email: 'demo@artelocal.cl', password: 'demo1234', ciudad: 'Valparaíso', telefono: '+56912345678', avatar_url: null, creado_en: ahora() },
    { id: 2, nombre: 'Tomás Rojas', email: 'tomas@artelocal.cl', password: 'tomas1234', ciudad: 'Chiloé', telefono: '+56987654321', avatar_url: null, creado_en: ahora() },
    { id: 3, nombre: 'Camila Soto', email: 'camila@artelocal.cl', password: 'camila1234', ciudad: 'Santiago', telefono: '+56955551234', avatar_url: null, creado_en: ahora() },
  ];
  const categorias = [
    { id: 1, nombre: 'Cerámica', descripcion: 'Tazas, platos, maceteros y piezas de arcilla' },
    { id: 2, nombre: 'Textil', descripcion: 'Tejidos, ponchos, mantas y accesorios' },
    { id: 3, nombre: 'Joyería', descripcion: 'Collares, aros y accesorios hechos a mano' },
    { id: 4, nombre: 'Madera', descripcion: 'Utensilios y objetos tallados en madera' },
    { id: 5, nombre: 'Cuero', descripcion: 'Billeteras, cinturones y bolsos' },
    { id: 6, nombre: 'Alimentos', descripcion: 'Conservas, mermeladas y productos gourmet locales' },
  ];
  const p = (id, usuario_id, categoria_id, titulo, descripcion, precio, stock, clave) => ({
    id, usuario_id, categoria_id, titulo, descripcion, precio, stock, imagen_url: img(clave), estado: 'activa', creado_en: ahora(),
  });
  const publicaciones = [
    p(1, 1, 1, 'Taza de cerámica esmaltada', 'Hecha a mano en torno, esmalte azul. Apta para lavavajillas, 350 ml.', 12000, 5, 'taza'),
    p(2, 1, 1, 'Set de platos de greda', 'Cuatro platos de greda cocida, ideales para servir en la mesa.', 28000, 3, 'platos'),
    p(3, 2, 2, 'Poncho de lana de oveja', 'Poncho tejido a telar con lana natural de Chiloé. Talla única.', 45000, 2, 'poncho'),
    p(4, 2, 2, 'Manta tejida a mano', 'Manta de lana teñida con tintes naturales, 150 x 200 cm.', 38000, 4, 'manta'),
    p(5, 3, 3, 'Collar de plata y lapislázuli', 'Collar artesanal con piedra de lapislázuli y cadena de plata 925.', 32000, 6, 'collar'),
    p(6, 3, 3, 'Aros de cobre martillado', 'Aros livianos de cobre martillado, hipoalergénicos.', 9500, 10, 'aros'),
    p(7, 2, 4, 'Tabla de picar de roble', 'Tabla de roble macizo con aceite mineral apto para alimentos.', 18000, 7, 'tabla'),
    p(8, 2, 4, 'Cuchara tallada en madera', 'Cuchara de madera de lenga tallada a mano.', 4500, 15, 'cuchara'),
    p(9, 3, 5, 'Billetera de cuero vegetal', 'Billetera cosida a mano con cuero curtido vegetal.', 22000, 8, 'billetera'),
    p(10, 1, 5, 'Cinturón de cuero trenzado', 'Cinturón trenzado a mano con hebilla de bronce.', 16000, 5, 'cinturon'),
    p(11, 1, 6, 'Mermelada de mora silvestre', 'Frasco de 300 g, sin conservantes, receta de campo.', 5500, 20, 'mermelada'),
    p(12, 3, 6, 'Miel de ulmo', 'Miel pura de ulmo, frasco de 500 g.', 8900, 12, 'miel'),
  ];
  const favoritos = [{ usuario_id: 1, publicacion_id: 3, creado_en: ahora() }];
  return { usuarios, categorias, publicaciones, favoritos, sigId: { usuarios: 4, publicaciones: 13 } };
}

const cargar = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* sin localStorage: se usa la semilla en memoria */ }
  const db = semilla();
  guardar(db);
  return db;
};
const guardar = (db) => {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignorar */ }
};

class ErrorMock extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const fallo = (status, mensaje) => { throw new ErrorMock(status, mensaje); };

const sinPassword = ({ password, ...resto }) => resto; // eslint-disable-line no-unused-vars

const resumen = (pub, db) => ({
  id: pub.id,
  titulo: pub.titulo,
  precio: pub.precio,
  stock: pub.stock,
  imagen_url: pub.imagen_url,
  estado: pub.estado,
  categoria: db.categorias.find((c) => c.id === pub.categoria_id)?.nombre ?? '',
  vendedor: db.usuarios.find((u) => u.id === pub.usuario_id)?.nombre ?? '',
});

const usuarioAutenticado = (token, db) => {
  const id = Number(String(token ?? '').replace('mock.', ''));
  const usuario = db.usuarios.find((u) => u.id === id);
  if (!token || !usuario) fallo(401, 'Sesión inválida o expirada');
  return usuario;
};

const validarPublicacion = (b, parcial = false) => {
  const falta = (k) => b[k] === undefined || b[k] === null || b[k] === '';
  if (!parcial && ['titulo', 'descripcion', 'precio', 'stock', 'categoria_id'].some(falta)) {
    fallo(400, 'Faltan datos obligatorios de la publicación');
  }
  if (b.precio !== undefined && (!Number.isInteger(Number(b.precio)) || Number(b.precio) < 0)) fallo(400, 'El precio debe ser un entero mayor o igual a 0');
  if (b.stock !== undefined && (!Number.isInteger(Number(b.stock)) || Number(b.stock) < 0)) fallo(400, 'El stock debe ser un entero mayor o igual a 0');
  if (b.estado !== undefined && !['activa', 'pausada', 'agotada'].includes(b.estado)) fallo(400, 'Estado inválido');
};

const manejadores = [
  ['POST', /^\/registro$/, ({ body, db }) => {
    const { nombre, email, password, ciudad = null, telefono = null } = body ?? {};
    if (!nombre || !email || !password) fallo(400, 'Nombre, email y contraseña son obligatorios');
    if (db.usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase())) fallo(409, 'El email ya está registrado');
    const usuario = { id: db.sigId.usuarios++, nombre, email, password, ciudad, telefono, avatar_url: null, creado_en: ahora() };
    db.usuarios.push(usuario);
    return [201, { id: usuario.id, nombre, email, ciudad, telefono }];
  }],
  ['POST', /^\/login$/, ({ body, db }) => {
    const { email, password } = body ?? {};
    if (!email || !password) fallo(400, 'Email y contraseña son obligatorios');
    const u = db.usuarios.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) fallo(401, 'Email o contraseña incorrectos');
    return [200, { token: `mock.${u.id}`, usuario: { id: u.id, nombre: u.nombre, email: u.email } }];
  }],
  ['GET', /^\/perfil$/, ({ token, db }) => [200, sinPassword(usuarioAutenticado(token, db))]],
  ['PUT', /^\/perfil$/, ({ token, body, db }) => {
    const u = usuarioAutenticado(token, db);
    ['nombre', 'ciudad', 'telefono', 'avatar_url'].forEach((k) => { if (body?.[k] !== undefined) u[k] = body[k]; });
    if (!u.nombre) fallo(400, 'El nombre no puede quedar vacío');
    return [200, sinPassword(u)];
  }],
  ['GET', /^\/categorias$/, ({ db }) => [200, db.categorias]],
  ['GET', /^\/publicaciones$/, ({ query, db }) => {
    let lista = db.publicaciones.filter((p) => p.estado === 'activa');
    if (query.get('categoria')) lista = lista.filter((p) => p.categoria_id === Number(query.get('categoria')));
    const q = (query.get('busqueda') ?? '').trim().toLowerCase();
    if (q) lista = lista.filter((p) => p.titulo.toLowerCase().includes(q));
    const orden = query.get('orden') ?? 'recientes';
    if (orden === 'precio_asc') lista.sort((a, b) => a.precio - b.precio);
    else if (orden === 'precio_desc') lista.sort((a, b) => b.precio - a.precio);
    else lista.sort((a, b) => b.id - a.id);
    const page = Math.max(1, Number(query.get('page')) || 1);
    const limit = Math.max(1, Number(query.get('limit')) || 9);
    return [200, {
      total: lista.length, page, limit,
      publicaciones: lista.slice((page - 1) * limit, page * limit).map((p) => resumen(p, db)),
    }];
  }],
  ['GET', /^\/mis-publicaciones$/, ({ token, db }) => {
    const u = usuarioAutenticado(token, db);
    return [200, db.publicaciones.filter((p) => p.usuario_id === u.id).sort((a, b) => b.id - a.id).map((p) => resumen(p, db))];
  }],
  ['GET', /^\/publicaciones\/(\d+)$/, ({ params, db }) => {
    const p = db.publicaciones.find((x) => x.id === Number(params[0]));
    if (!p) fallo(404, 'La publicación no existe');
    const cat = db.categorias.find((c) => c.id === p.categoria_id);
    const v = db.usuarios.find((u) => u.id === p.usuario_id);
    const { usuario_id, categoria_id, ...resto } = p; // eslint-disable-line no-unused-vars
    return [200, { ...resto, categoria: { id: cat.id, nombre: cat.nombre }, vendedor: { id: v.id, nombre: v.nombre, ciudad: v.ciudad, telefono: v.telefono } }];
  }],
  ['POST', /^\/publicaciones$/, ({ token, body, db }) => {
    const u = usuarioAutenticado(token, db);
    validarPublicacion(body ?? {});
    if (!db.categorias.some((c) => c.id === Number(body.categoria_id))) fallo(400, 'Categoría inexistente');
    const pub = {
      id: db.sigId.publicaciones++, usuario_id: u.id, categoria_id: Number(body.categoria_id),
      titulo: body.titulo, descripcion: body.descripcion, precio: Number(body.precio), stock: Number(body.stock),
      imagen_url: body.imagen_url || null, estado: 'activa', creado_en: ahora(),
    };
    db.publicaciones.push(pub);
    return [201, pub];
  }],
  ['PUT', /^\/publicaciones\/(\d+)$/, ({ token, params, body, db }) => {
    const u = usuarioAutenticado(token, db);
    const pub = db.publicaciones.find((x) => x.id === Number(params[0]));
    if (!pub) fallo(404, 'La publicación no existe');
    if (pub.usuario_id !== u.id) fallo(403, 'La publicación no te pertenece');
    validarPublicacion(body ?? {}, true);
    ['titulo', 'descripcion', 'imagen_url', 'estado'].forEach((k) => { if (body[k] !== undefined) pub[k] = body[k]; });
    ['precio', 'stock', 'categoria_id'].forEach((k) => { if (body[k] !== undefined) pub[k] = Number(body[k]); });
    return [200, pub];
  }],
  ['DELETE', /^\/publicaciones\/(\d+)$/, ({ token, params, db }) => {
    const u = usuarioAutenticado(token, db);
    const pub = db.publicaciones.find((x) => x.id === Number(params[0]));
    if (!pub) fallo(404, 'La publicación no existe');
    if (pub.usuario_id !== u.id) fallo(403, 'La publicación no te pertenece');
    db.publicaciones = db.publicaciones.filter((x) => x.id !== pub.id);
    db.favoritos = db.favoritos.filter((f) => f.publicacion_id !== pub.id);
    return [200, { mensaje: 'Publicación eliminada' }];
  }],
  ['GET', /^\/favoritos$/, ({ token, db }) => {
    const u = usuarioAutenticado(token, db);
    const ids = db.favoritos.filter((f) => f.usuario_id === u.id).map((f) => f.publicacion_id);
    return [200, db.publicaciones.filter((p) => ids.includes(p.id)).map((p) => resumen(p, db))];
  }],
  ['POST', /^\/favoritos\/(\d+)$/, ({ token, params, db }) => {
    const u = usuarioAutenticado(token, db);
    const id = Number(params[0]);
    if (!db.publicaciones.some((p) => p.id === id)) fallo(404, 'La publicación no existe');
    if (db.favoritos.some((f) => f.usuario_id === u.id && f.publicacion_id === id)) fallo(409, 'Ya está en favoritos');
    const fav = { usuario_id: u.id, publicacion_id: id, creado_en: ahora() };
    db.favoritos.push(fav);
    return [201, fav];
  }],
  ['DELETE', /^\/favoritos\/(\d+)$/, ({ token, params, db }) => {
    const u = usuarioAutenticado(token, db);
    const id = Number(params[0]);
    const antes = db.favoritos.length;
    db.favoritos = db.favoritos.filter((f) => !(f.usuario_id === u.id && f.publicacion_id === id));
    if (db.favoritos.length === antes) fallo(404, 'No estaba en favoritos');
    return [200, { mensaje: 'Favorito eliminado' }];
  }],
];

export async function mockRequest(method, path, body, token) {
  await new Promise((r) => setTimeout(r, 250)); // simula latencia de red
  const url = new URL(path, 'http://mock');
  const db = cargar();
  try {
    for (const [m, patron, fn] of manejadores) {
      if (m !== method) continue;
      const coincide = url.pathname.match(patron);
      if (!coincide) continue;
      const [, respuesta] = fn({ body, token, db, query: url.searchParams, params: coincide.slice(1) });
      guardar(db);
      return respuesta;
    }
    return fallo(404, 'Ruta no encontrada');
  } catch (e) {
    if (e instanceof ErrorMock) throw e;
    throw new ErrorMock(500, 'Error interno del servidor');
  }
}

export { ErrorMock };
