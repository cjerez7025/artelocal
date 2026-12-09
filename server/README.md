# ArteLocal — Backend (Hito 3)

API REST del marketplace de productos artesanales. **Node.js + Express + PostgreSQL (pg) + JWT**.
Implementa el contrato de datos definido en el Hito 1 (`05-contrato-api-rest.md`).

## Cómo ejecutarlo

Requisitos: Node.js y PostgreSQL instalados.

```bash
npm install
cp .env.example .env     # en Windows: copy .env.example .env
```

Abre `.env` y completa `DB_PASSWORD` (tu contraseña de PostgreSQL) y `JWT_SECRET` (cualquier texto largo y secreto). Luego:

```bash
npm run db:setup         # crea la base "artelocal", las tablas y datos de ejemplo
npm run dev              # API en http://localhost:3000/api (con nodemon)
npm test                 # pruebas con Jest + Supertest
```

`npm run db:setup -- --reset` borra las tablas y las crea de nuevo.
Usuarios de ejemplo: `demo@artelocal.cl` / `demo1234`, `tomas@artelocal.cl` / `tomas1234`, `camila@artelocal.cl` / `camila1234`.

## Requerimientos del hito

| Requerimiento | Dónde está |
|---|---|
| Proyecto npm + dependencias | `package.json`: express, pg, cors, dotenv, jsonwebtoken, bcryptjs; dev: nodemon, jest, supertest |
| **pg** y PostgreSQL | `src/config/db.js` (Pool) y `src/models/*` (consultas parametrizadas; las respuestas se devuelven al cliente en los controladores) |
| **JWT** (autenticación y autorización) | `src/controllers/auth.js` firma el token en el login; `src/middlewares/verificarToken.js` lo verifica; `verificarDuenio.js` autoriza editar o eliminar solo lo propio. Contraseñas con bcrypt |
| **CORS** | `src/app.js` (`cors()`; origen configurable con `CORS_ORIGIN`) |
| **Middlewares** con `next` | `verificarToken`, `validaciones` (registro, login, perfil, publicación, ids), `verificarDuenio`, `errores`; se aplican en `src/routes/index.js` |
| **Tests** de 4 o más rutas con códigos de estado | `tests/auth.test.js` y `tests/publicaciones.test.js` (34 casos: 200, 201, 400, 401, 403, 404, 409 y 500) |

## Rutas

Base: `http://localhost:3000/api`. Las privadas requieren `Authorization: Bearer <token>`.

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/registro` | Pública |
| POST | `/login` | Pública |
| GET | `/perfil` | Privada |
| PUT | `/perfil` | Privada |
| GET | `/categorias` | Pública |
| GET | `/publicaciones?categoria=&busqueda=&orden=&page=&limit=` | Pública |
| GET | `/publicaciones/:id` | Pública |
| GET | `/mis-publicaciones` | Privada |
| POST | `/publicaciones` | Privada |
| PUT | `/publicaciones/:id` | Privada (dueño) |
| DELETE | `/publicaciones/:id` | Privada (dueño) |
| GET | `/favoritos` | Privada |
| POST | `/favoritos/:publicacionId` | Privada |
| DELETE | `/favoritos/:publicacionId` | Privada |

Los errores siempre responden `{ "error": "mensaje" }`. El archivo `peticiones.http` trae un ejemplo de cada ruta para probar con Thunder Client o la extensión REST Client.

## Estructura

```
server/
├── database/       schema.sql (tablas) y datosEjemplo.js
├── scripts/        setupDb.js (crea la BD y carga datos)
├── src/
│   ├── config/       db.js (conexión pg)
│   ├── controllers/  auth, usuarios, categorias, publicaciones, favoritos
│   ├── middlewares/  verificarToken, verificarDuenio, validaciones, errores
│   ├── models/       consultas SQL
│   ├── routes/       definición de rutas
│   ├── utils/        ApiError
│   ├── app.js        aplicación Express (la usan los tests)
│   └── index.js      arranque del servidor
└── tests/          Jest + Supertest
```

## Conectar el frontend

En `client/.env`:

```
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:3000/api
```

## Notas

- Las pruebas simulan la capa de modelos, por eso corren sin base de datos.
- Para el despliegue (Hito 4) basta definir `DATABASE_URL` (y `DB_SSL=true`) en lugar de las variables `DB_*`.
