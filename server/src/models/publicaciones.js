const pool = require('../config/db');

// Formato "resumen" usado en listados (ver contrato de la API, Hito 1)
const SELECT_RESUMEN = `
  SELECT p.id, p.titulo, p.precio, p.stock, p.imagen_url, p.estado,
         c.nombre AS categoria, u.nombre AS vendedor
  FROM publicaciones p
  JOIN categorias c ON c.id = p.categoria_id
  JOIN usuarios u ON u.id = p.usuario_id`;

const ORDENES = {
  recientes: 'p.creado_en DESC, p.id DESC',
  precio_asc: 'p.precio ASC, p.id DESC',
  precio_desc: 'p.precio DESC, p.id DESC',
};

const escaparLike = (texto) => texto.replace(/[\\%_]/g, '\\$&');

const listar = async ({ categoria, busqueda, orden = 'recientes', page = 1, limit = 9 }) => {
  const condiciones = ["p.estado = 'activa'"];
  const valores = [];
  if (categoria) {
    valores.push(categoria);
    condiciones.push(`p.categoria_id = $${valores.length}`);
  }
  if (busqueda) {
    valores.push(`%${escaparLike(busqueda)}%`);
    condiciones.push(`p.titulo ILIKE $${valores.length}`);
  }
  const where = `WHERE ${condiciones.join(' AND ')}`;

  const { rows: conteo } = await pool.query(
    `SELECT COUNT(*)::int AS total FROM publicaciones p ${where}`,
    valores,
  );
  const { rows } = await pool.query(
    `${SELECT_RESUMEN} ${where} ORDER BY ${ORDENES[orden]} LIMIT $${valores.length + 1} OFFSET $${valores.length + 2}`,
    [...valores, limit, (page - 1) * limit],
  );
  return { total: conteo[0].total, publicaciones: rows };
};

const listarPorUsuario = async (usuarioId) => {
  const { rows } = await pool.query(
    `${SELECT_RESUMEN} WHERE p.usuario_id = $1 ORDER BY p.creado_en DESC, p.id DESC`,
    [usuarioId],
  );
  return rows;
};

const obtenerDetalle = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.id, p.titulo, p.descripcion, p.precio, p.stock, p.imagen_url, p.estado, p.creado_en,
            c.id AS categoria_id, c.nombre AS categoria_nombre,
            u.id AS vendedor_id, u.nombre AS vendedor_nombre, u.ciudad AS vendedor_ciudad, u.telefono AS vendedor_telefono
     FROM publicaciones p
     JOIN categorias c ON c.id = p.categoria_id
     JOIN usuarios u ON u.id = p.usuario_id
     WHERE p.id = $1`,
    [id],
  );
  const r = rows[0];
  if (!r) return null;
  return {
    id: r.id,
    titulo: r.titulo,
    descripcion: r.descripcion,
    precio: r.precio,
    stock: r.stock,
    imagen_url: r.imagen_url,
    estado: r.estado,
    creado_en: r.creado_en,
    categoria: { id: r.categoria_id, nombre: r.categoria_nombre },
    vendedor: { id: r.vendedor_id, nombre: r.vendedor_nombre, ciudad: r.vendedor_ciudad, telefono: r.vendedor_telefono },
  };
};

// Fila cruda (con usuario_id) para comprobar quién es el dueño
const buscarPorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM publicaciones WHERE id = $1', [id]);
  return rows[0] ?? null;
};

const crear = async ({ usuario_id, categoria_id, titulo, descripcion, precio, stock, imagen_url = null }) => {
  const { rows } = await pool.query(
    `INSERT INTO publicaciones (usuario_id, categoria_id, titulo, descripcion, precio, stock, imagen_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [usuario_id, categoria_id, titulo, descripcion, precio, stock, imagen_url],
  );
  return rows[0];
};

const CAMPOS_EDITABLES = ['titulo', 'descripcion', 'precio', 'stock', 'categoria_id', 'imagen_url', 'estado'];

const actualizar = async (id, datos) => {
  const campos = CAMPOS_EDITABLES.filter((c) => datos[c] !== undefined);
  if (!campos.length) return buscarPorId(id);
  const sets = campos.map((c, i) => `${c} = $${i + 2}`).join(', ');
  const { rows } = await pool.query(
    `UPDATE publicaciones SET ${sets} WHERE id = $1 RETURNING *`,
    [id, ...campos.map((c) => datos[c])],
  );
  return rows[0] ?? null;
};

const eliminar = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM publicaciones WHERE id = $1', [id]);
  return rowCount > 0;
};

module.exports = { listar, listarPorUsuario, obtenerDetalle, buscarPorId, crear, actualizar, eliminar };
