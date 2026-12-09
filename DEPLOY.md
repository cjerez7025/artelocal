# Despliegue de ArteLocal (Hito 4)

Arquitectura en producción:

```
Navegador ──► Netlify (cliente React) ──► Render (API Express) ──► Render PostgreSQL
```

| Pieza | Plataforma | Archivo de configuración |
|---|---|---|
| Cliente | Netlify | `client/netlify.toml` |
| Backend (API) | Render, Web Service | `render.yaml` |
| Base de datos | Render, PostgreSQL | `render.yaml` |

## 1. Subir el proyecto a GitHub

Render y Netlify despliegan desde un repositorio. Desde la carpeta raíz del proyecto:

```bash
git init
git add .
git commit -m "ArteLocal: cliente, API y despliegue"
gh repo create artelocal --private --source=. --push
```

## 2. Base de datos y API en Render

1. Entra a <https://dashboard.render.com> e inicia sesión con GitHub.
2. **New → Blueprint** y elige el repositorio `artelocal`. Render lee `render.yaml` y crea:
   - la base de datos `artelocal-db` (PostgreSQL), y
   - el servicio web `artelocal-api` (carpeta `server`), con `DATABASE_URL` conectada a la base de datos y un `JWT_SECRET` generado automáticamente.
3. Pulsa **Apply** y espera a que el servicio quede en estado **Live**. Al iniciar, el servicio ejecuta `scripts/setupDb.js`, que **crea las tablas** y carga los datos de ejemplo.
4. Prueba la API abriendo `https://<tu-servicio>.onrender.com/api` (debe responder `{"mensaje":"API de ArteLocal funcionando"}`) y `.../api/publicaciones`.

> En el plan gratuito el servicio se duerme tras unos minutos sin uso: la primera petición puede tardar ~1 minuto en despertarlo. La base de datos gratuita de Render caduca a los 30 días.

## 3. Cliente en Netlify

1. Edita `client/netlify.toml` y pon la URL real de tu API en `VITE_API_URL` (termina en `/api`). Haz commit y push.
2. Entra a <https://app.netlify.com> → **Add new site → Import an existing project** y elige el repositorio.
3. Configura:
   - **Base directory:** `client`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist` (lo toma de `netlify.toml`)
4. **Deploy**. Netlify entrega la URL pública del cliente (esa es la que se entrega en el hito).

## 4. Verificación (integración y persistencia)

1. Abre la URL de Netlify, regístrate con un correo nuevo e inicia sesión.
2. Crea una publicación, márcala como favorita, recarga la página y comprueba que sigue ahí.
3. Confirma en la base de datos que los datos están en Render: en el panel de `artelocal-db` copia la **External Database URL** y conéctate desde pgAdmin (o usa la pestaña de conexión de Render). Consulta `SELECT id, nombre, email FROM usuarios;` y `SELECT id, titulo FROM publicaciones;`: deben aparecer los registros creados desde la app.

## Variables de entorno en producción

| Servicio | Variable | Valor |
|---|---|---|
| API | `DATABASE_URL` | La entrega Render desde la base de datos |
| API | `DB_SSL` | `true` |
| API | `JWT_SECRET` | Generado por Render |
| API | `CORS_ORIGIN` | (opcional) URL de Netlify para restringir el acceso, por ejemplo `https://artelocal.netlify.app` |
| Cliente | `VITE_USE_MOCK` | `false` |
| Cliente | `VITE_API_URL` | `https://<tu-servicio>.onrender.com/api` |
