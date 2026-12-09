# ArteLocal — Frontend (Hito 2)

Marketplace de productos artesanales y emprendedores locales. Aplicación cliente hecha con **React + Vite**.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compilación de producción
```

Usuario de prueba: `demo@artelocal.cl` / `demo1234`

## Datos simulados y backend real

Todavía no existe el backend (Hito 3), así que por defecto la app usa un **servidor simulado** (`src/services/mockServer.js`) que responde exactamente según el contrato de la API REST definido en el Hito 1 (mismas rutas, métodos, request, response y códigos de error). Los datos se guardan en `localStorage`.

Para consumir la API real cuando esté lista, crea un archivo `.env` (ver `.env.example`):

```
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:3000/api
```

No hay que cambiar nada más: las vistas hablan con `src/services/recursos.js`, que usa `src/services/api.js`.

## Requerimientos del hito

| Requerimiento | Dónde está |
|---|---|
| Proyecto creado con `npx` + dependencias | `npx create-vite client --template react`; dependencias extra: `react-router-dom`, `bootstrap`, `react-bootstrap`, `sweetalert2` (ver `package.json`) |
| **React Router** | `src/App.jsx` (rutas públicas y privadas, rutas anidadas, `*` para 404). `Link`/`NavLink` en `Navbar.jsx` y tarjetas; redirección programática con `useNavigate` en `Login`, `Registro`, `Navbar` (salir), `FavoritoBtn`, `CrearPublicacion`, `EditarPublicacion`; `<Navigate>` en `RutaPrivada` y `RutaInvitado`; `useParams` y `useSearchParams` en detalle y galería |
| **Componentes con props y renderización dinámica** | `PublicacionCard` (props `publicacion`, `mostrarFavorito`, `onEliminar`), `ListaPublicaciones` (`.map` de tarjetas), `PublicacionForm` (compartido por crear y editar), `FavoritoBtn`, `ImagenProducto`, `Cargando` |
| **Hooks** | `useState`, `useEffect`, `useContext`, `useReducer`, `useMemo`, `useCallback`, `useRef` y hooks propios en `src/hooks`: `useAuth`, `usePublicaciones`, `useForm`, `useFetch`, `useDebounce` |
| **Context API (estado global)** | `src/context/AuthContext.jsx` (sesión: usuario y token, login, registro, logout, editar perfil) y `src/context/PublicacionesContext.jsx` (listado, filtros, categorías, favoritos, CRUD) con `useReducer`; ambos montados en `src/main.jsx` |

## Vistas

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Página principal | Pública |
| `/publicaciones` | Galería (búsqueda, categoría, orden, paginación) | Pública |
| `/publicaciones/:id` | Detalle de publicación | Pública |
| `/login` | Inicio de sesión | Pública |
| `/registro` | Registro | Pública |
| `/perfil` | Mi perfil (datos, mis publicaciones, favoritos) | Privada |
| `/publicaciones/nueva` | Crear publicación | Privada |
| `/publicaciones/:id/editar` | Editar publicación | Privada |

## Estructura

```
src/
├── components/   Navbar, Layout, PublicacionCard, ListaPublicaciones, PublicacionForm, FavoritoBtn, RutaPrivada, RutaInvitado...
├── context/      AuthContext, PublicacionesContext
├── hooks/        useAuth, usePublicaciones, useForm, useFetch, useDebounce
├── pages/        una por vista
├── services/     api.js, recursos.js, mockServer.js
└── utils/        formato.js, alertas.js
```

## Créditos de las imágenes

Las fotos de los productos de ejemplo provienen de [Wikimedia Commons](https://commons.wikimedia.org) (archivos con licencias libres, cada uno con su autor en su página de origen). Son solo datos de demostración: al crear una publicación se usa la URL de imagen que ingrese el usuario, y si no hay foto se muestra una ilustración según la categoría.
