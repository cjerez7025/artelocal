// Crea la base de datos (si no existe), las tablas y los datos de ejemplo.
//   npm run db:setup           -> crea lo que falte
//   npm run db:setup -- --reset -> borra las tablas y las vuelve a crear
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const bcrypt = require('bcryptjs');
const { FOTOS, USUARIOS, CATEGORIAS, PUBLICACIONES } = require('../database/datosEjemplo');

const reset = process.argv.includes('--reset');
const conexion = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined }
  : {
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD,
    };
const nombreBd = process.env.DB_NAME || 'artelocal';

async function crearBaseSiNoExiste() {
  if (process.env.DATABASE_URL) return; // en la nube la base ya viene creada
  const admin = new Client({ ...conexion, database: 'postgres' });
  await admin.connect();
  const { rowCount } = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [nombreBd]);
  if (!rowCount) {
    await admin.query(`CREATE DATABASE "${nombreBd.replace(/"/g, '')}"`);
    console.log(`Base de datos "${nombreBd}" creada`);
  }
  await admin.end();
}

async function main() {
  await crearBaseSiNoExiste();

  const db = new Client(process.env.DATABASE_URL ? conexion : { ...conexion, database: nombreBd });
  await db.connect();

  if (reset) {
    await db.query('DROP TABLE IF EXISTS favoritos, publicaciones, categorias, usuarios CASCADE');
    console.log('Tablas eliminadas');
  }

  await db.query(fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8'));
  console.log('Tablas listas');

  for (const [nombre, descripcion] of CATEGORIAS) {
    await db.query('INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) ON CONFLICT (nombre) DO NOTHING', [nombre, descripcion]);
  }

  const { rows: existentes } = await db.query('SELECT COUNT(*)::int AS n FROM usuarios');
  if (existentes[0].n === 0) {
    const idsUsuarios = [];
    for (const u of USUARIOS) {
      const { rows } = await db.query(
        'INSERT INTO usuarios (nombre, email, password, ciudad, telefono) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [u.nombre, u.email, await bcrypt.hash(u.password, 10), u.ciudad, u.telefono],
      );
      idsUsuarios.push(rows[0].id);
    }
    const { rows: cats } = await db.query('SELECT id FROM categorias ORDER BY id');
    const idsPublicaciones = [];
    for (const [iu, ic, titulo, descripcion, precio, stock, foto] of PUBLICACIONES) {
      const { rows } = await db.query(
        `INSERT INTO publicaciones (usuario_id, categoria_id, titulo, descripcion, precio, stock, imagen_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [idsUsuarios[iu], cats[ic].id, titulo, descripcion, precio, stock, FOTOS[foto]],
      );
      idsPublicaciones.push(rows[0].id);
    }
    // el usuario demo tiene el poncho como favorito
    await db.query('INSERT INTO favoritos (usuario_id, publicacion_id) VALUES ($1, $2)', [idsUsuarios[0], idsPublicaciones[2]]);
    console.log(`Datos de ejemplo cargados (${USUARIOS.length} usuarios, ${PUBLICACIONES.length} publicaciones)`);
  } else {
    console.log('Ya hay usuarios: no se cargan datos de ejemplo (usa --reset para empezar de cero)');
  }

  await db.end();
}

main().catch((e) => {
  console.error('Error al preparar la base de datos:', e.message);
  process.exit(1);
});
