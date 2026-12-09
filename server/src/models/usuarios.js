const pool = require('../config/db');

const PUBLICOS = 'id, nombre, email, ciudad, telefono, avatar_url, creado_en';

const crear = async ({ nombre, email, passwordHash, ciudad = null, telefono = null }) => {
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nombre, email, password, ciudad, telefono)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, nombre, email, ciudad, telefono`,
    [nombre, email.toLowerCase(), passwordHash, ciudad, telefono],
  );
  return rows[0];
};

const buscarPorEmail = async (email) => {
  const { rows } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email.toLowerCase()]);
  return rows[0] ?? null;
};

const buscarPorId = async (id) => {
  const { rows } = await pool.query(`SELECT ${PUBLICOS} FROM usuarios WHERE id = $1`, [id]);
  return rows[0] ?? null;
};

const CAMPOS_EDITABLES = ['nombre', 'ciudad', 'telefono', 'avatar_url'];

const actualizar = async (id, datos) => {
  const campos = CAMPOS_EDITABLES.filter((c) => datos[c] !== undefined);
  if (!campos.length) return buscarPorId(id);
  const sets = campos.map((c, i) => `${c} = $${i + 2}`).join(', ');
  const { rows } = await pool.query(
    `UPDATE usuarios SET ${sets} WHERE id = $1 RETURNING ${PUBLICOS}`,
    [id, ...campos.map((c) => datos[c])],
  );
  return rows[0] ?? null;
};

module.exports = { crear, buscarPorEmail, buscarPorId, actualizar };
