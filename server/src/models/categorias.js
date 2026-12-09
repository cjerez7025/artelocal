const pool = require('../config/db');

const listar = async () => {
  const { rows } = await pool.query('SELECT id, nombre, descripcion FROM categorias ORDER BY id');
  return rows;
};

const existe = async (id) => {
  const { rowCount } = await pool.query('SELECT 1 FROM categorias WHERE id = $1', [id]);
  return rowCount > 0;
};

module.exports = { listar, existe };
