require('dotenv').config({ quiet: true });
const { Pool } = require('pg');

// En producción (Render, Hito 4) se usa DATABASE_URL; en local, las variables DB_*
const config = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
    }
  : {
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'artelocal',
    };

const pool = new Pool(config);

module.exports = pool;
