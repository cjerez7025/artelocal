-- ArteLocal - Hito 1: diseño de la base de datos (PostgreSQL)
-- CREATE DATABASE artelocal;

CREATE TABLE usuarios (
  id         SERIAL PRIMARY KEY,
  nombre     VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,          -- hash bcrypt
  ciudad     VARCHAR(80),
  telefono   VARCHAR(20),
  avatar_url TEXT,
  creado_en  TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE categorias (
  id          SERIAL PRIMARY KEY,
  nombre      VARCHAR(60) NOT NULL UNIQUE,
  descripcion TEXT
);

CREATE TABLE publicaciones (
  id           SERIAL PRIMARY KEY,
  usuario_id   INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  categoria_id INT NOT NULL REFERENCES categorias(id),
  titulo       VARCHAR(120) NOT NULL,
  descripcion  TEXT NOT NULL,
  precio       INT NOT NULL CHECK (precio >= 0),   -- CLP
  stock        INT NOT NULL DEFAULT 1 CHECK (stock >= 0),
  imagen_url   TEXT,
  estado       VARCHAR(10) NOT NULL DEFAULT 'activa'
               CHECK (estado IN ('activa', 'pausada', 'agotada')),
  creado_en    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE favoritos (
  id             SERIAL PRIMARY KEY,
  usuario_id     INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  publicacion_id INT NOT NULL REFERENCES publicaciones(id) ON DELETE CASCADE,
  creado_en      TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (usuario_id, publicacion_id)
);

INSERT INTO categorias (nombre, descripcion) VALUES
  ('Cerámica',  'Tazas, platos, maceteros y piezas de arcilla'),
  ('Textil',    'Tejidos, ponchos, mantas y accesorios'),
  ('Joyería',   'Collares, aros y accesorios hechos a mano'),
  ('Madera',    'Utensilios y objetos tallados en madera'),
  ('Cuero',     'Billeteras, cinturones y bolsos'),
  ('Alimentos', 'Conservas, mermeladas y productos gourmet locales');
