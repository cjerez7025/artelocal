-- ArteLocal - esquema de la base de datos (diseño del Hito 1)
-- Se ejecuta con: npm run db:setup

CREATE TABLE IF NOT EXISTS usuarios (
  id         SERIAL PRIMARY KEY,
  nombre     VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,          -- hash bcrypt
  ciudad     VARCHAR(80),
  telefono   VARCHAR(20),
  avatar_url TEXT,
  creado_en  TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categorias (
  id          SERIAL PRIMARY KEY,
  nombre      VARCHAR(60) NOT NULL UNIQUE,
  descripcion TEXT
);

CREATE TABLE IF NOT EXISTS publicaciones (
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

CREATE TABLE IF NOT EXISTS favoritos (
  id             SERIAL PRIMARY KEY,
  usuario_id     INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  publicacion_id INT NOT NULL REFERENCES publicaciones(id) ON DELETE CASCADE,
  creado_en      TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (usuario_id, publicacion_id)
);

CREATE INDEX IF NOT EXISTS idx_publicaciones_usuario ON publicaciones (usuario_id);
CREATE INDEX IF NOT EXISTS idx_publicaciones_categoria ON publicaciones (categoria_id);
