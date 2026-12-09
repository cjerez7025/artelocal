const pool = require('../config/db');

const listar = async (usuarioId) => {
  const { rows } = await pool.query(
    `SELECT p.id, p.titulo, p.precio, p.stock, p.imagen_url, p.estado,
            c.nombre AS categoria, u.nombre AS vendedor
     FROM favoritos f
     JOIN publicaciones p ON p.id = f.publicacion_id
     JOIN categorias c ON c.id = p.categoria_id
     JOIN usuarios u ON u.id = p.usuario_id
     WHERE f.usuario_id = $1
     ORDER BY f.creado_en DESC, f.id DESC`,
    [usuarioId],
  );
  return rows;
};

// Devuelve null si ya existía (restricción UNIQUE usuario_id + publicacion_id)
const agregar = async (usuarioId, publicacionId) => {
  const { rows } = await pool.query(
    `INSERT INTO favoritos (usuario_id, publicacion_id)
     VALUES ($1, $2)
     ON CONFLICT (usuario_id, publicacion_id) DO NOTHING
     RETURNING usuario_id, publicacion_id, creado_en`,
    [usuarioId, publicacionId],
  );
  return rows[0] ?? null;
};

const quitar = async (usuarioId, publicacionId) => {
  const { rowCount } = await pool.query(
    'DELETE FROM favoritos WHERE usuario_id = $1 AND publicacion_id = $2',
    [usuarioId, publicacionId],
  );
  return rowCount > 0;
};

module.exports = { listar, agregar, quitar };
