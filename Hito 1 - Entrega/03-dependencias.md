# ArteLocal — Lista de dependencias

Marketplace de productos artesanales y emprendedores locales.
Stack: **React + Node/Express + PostgreSQL**.

## Frontend (carpeta `client/`)

### Dependencias de producción

| Paquete | Para qué se usa |
|---|---|
| `react` | Librería base de la interfaz |
| `react-dom` | Renderizado de React en el navegador |
| `react-router-dom` | Navegación entre vistas y rutas públicas/privadas |
| `bootstrap` | Framework CSS (estilos y grilla responsive) |
| `react-bootstrap` | Componentes de Bootstrap listos para React (navbar, cards, formularios) |
| `sweetalert2` | Alertas y confirmaciones (login, eliminar publicación) |

### Dependencias de desarrollo

| Paquete | Para qué se usa |
|---|---|
| `vite` | Herramienta de construcción y servidor de desarrollo |
| `@vitejs/plugin-react` | Soporte de React en Vite |
| `eslint` | Revisión de calidad del código |

### Estado global
Se usa la **Context API** de React (incluida en `react`), sin librerías extra. Guarda los datos de sesión (usuario y token) y el estado de favoritos.

## Backend (carpeta `server/`)

### Dependencias de producción

| Paquete | Para qué se usa |
|---|---|
| `express` | Framework del servidor y de la API REST |
| `pg` | Conexión y consultas a PostgreSQL |
| `cors` | Permite las peticiones desde el frontend (otro origen) |
| `dotenv` | Variables de entorno (credenciales de BD, secreto JWT) |
| `jsonwebtoken` | Generación y verificación de tokens de sesión (JWT) |
| `bcryptjs` | Encriptación de contraseñas |

### Dependencias de desarrollo

| Paquete | Para qué se usa |
|---|---|
| `nodemon` | Reinicio automático del servidor en desarrollo |
| `jest` | Tests de la API |
| `supertest` | Peticiones HTTP simuladas para los tests |

## Herramientas externas

| Herramienta | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| PostgreSQL | Base de datos |
| Postman | Pruebas manuales de la API |
| Git / GitHub | Control de versiones |
| Render / Netlify | Despliegue (Hito 4) |

## Estructura de carpetas del backend

```
server/
├── src/
│   ├── config/        db.js (pool de pg)
│   ├── controllers/   auth, usuarios, publicaciones, favoritos, categorias
│   ├── middlewares/   verificarToken.js, validaciones
│   ├── routes/        rutas de cada recurso
│   ├── models/        consultas SQL
│   └── index.js       servidor Express
├── tests/             tests con Jest + Supertest
├── .env
└── package.json
```
