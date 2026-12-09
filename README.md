# ArteLocal — Marketplace de productos artesanales

Proyecto final de la carrera Full Stack JavaScript (Desafío Latam). Tienda online donde artesanos y emprendedores locales publican sus productos.

| Carpeta | Contenido |
|---|---|
| `client/` | Frontend: React + Vite, React Router, Context API y Bootstrap (Hito 2) |
| `server/` | Backend: Express + PostgreSQL (pg) + JWT, con tests Jest/Supertest (Hito 3) |
| `Hito 1 - Entrega/` | Diseño: boceto de vistas, navegación, base de datos y contrato de la API |
| `render.yaml` | Configuración de despliegue en Render (API + base de datos) |
| `DEPLOY.md` | Guía de despliegue (Hito 4) |

## Ejecutarlo en local

1. **Base de datos y API** (ver `server/README.md`): `cd server`, copiar `.env.example` a `.env`, completar la clave de PostgreSQL, y luego `npm install`, `npm run db:setup` y `npm run dev`.
2. **Cliente**: `cd client`, copiar `.env.example` a `.env` con `VITE_USE_MOCK=false`, y luego `npm install` y `npm run dev`.

Usuario de ejemplo: `demo@artelocal.cl` / `demo1234`.
