# ArteLocal — Contrato de datos de la API REST

Base URL local: `http://localhost:3000/api`
Formato: JSON (`Content-Type: application/json`).
Autenticación: rutas **privadas** requieren el header `Authorization: Bearer <token>` (JWT obtenido en el login).

## Resumen de rutas

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/registro` | Pública | Registrar un usuario |
| POST | `/login` | Pública | Iniciar sesión |
| GET | `/perfil` | Privada | Datos del usuario autenticado |
| PUT | `/perfil` | Privada | Editar datos del usuario autenticado |
| GET | `/categorias` | Pública | Listar categorías |
| GET | `/publicaciones` | Pública | Listar publicaciones (con filtros y paginación) |
| GET | `/publicaciones/:id` | Pública | Detalle de una publicación |
| GET | `/mis-publicaciones` | Privada | Publicaciones del usuario autenticado |
| POST | `/publicaciones` | Privada | Crear una publicación |
| PUT | `/publicaciones/:id` | Privada (dueño) | Editar una publicación |
| DELETE | `/publicaciones/:id` | Privada (dueño) | Eliminar una publicación |
| GET | `/favoritos` | Privada | Listar favoritos del usuario |
| POST | `/favoritos/:publicacionId` | Privada | Agregar a favoritos |
| DELETE | `/favoritos/:publicacionId` | Privada | Quitar de favoritos |

---

## Usuarios y sesión

### POST `/registro` — Pública

**Request body**
```json
{
  "nombre": "María Pérez",
  "email": "maria@ejemplo.cl",
  "password": "clave1234",
  "ciudad": "Valparaíso",
  "telefono": "+56912345678"
}
```
`ciudad` y `telefono` son opcionales.

**Response 201**
```json
{
  "id": 1,
  "nombre": "María Pérez",
  "email": "maria@ejemplo.cl",
  "ciudad": "Valparaíso",
  "telefono": "+56912345678"
}
```
**Errores:** `400` datos faltantes o inválidos · `409` el email ya está registrado.

### POST `/login` — Pública

**Request body**
```json
{ "email": "maria@ejemplo.cl", "password": "clave1234" }
```

**Response 200**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": { "id": 1, "nombre": "María Pérez", "email": "maria@ejemplo.cl" }
}
```
**Errores:** `400` datos faltantes · `401` email o contraseña incorrectos.

### GET `/perfil` — Privada

**Request:** sin body, solo el header `Authorization`.

**Response 200**
```json
{
  "id": 1,
  "nombre": "María Pérez",
  "email": "maria@ejemplo.cl",
  "ciudad": "Valparaíso",
  "telefono": "+56912345678",
  "avatar_url": null,
  "creado_en": "2026-11-07T15:30:00.000Z"
}
```
**Errores:** `401` token ausente o inválido.

### PUT `/perfil` — Privada

**Request body** (todos los campos opcionales)
```json
{
  "nombre": "María P. Soto",
  "ciudad": "Viña del Mar",
  "telefono": "+56987654321",
  "avatar_url": "https://ejemplo.cl/avatar.jpg"
}
```

**Response 200:** el usuario actualizado, con el mismo formato de `GET /perfil`.
**Errores:** `400` datos inválidos · `401` token ausente o inválido.

---

## Categorías

### GET `/categorias` — Pública

**Response 200**
```json
[
  { "id": 1, "nombre": "Cerámica", "descripcion": "Tazas, platos, maceteros y piezas de arcilla" },
  { "id": 2, "nombre": "Textil", "descripcion": "Tejidos, ponchos, mantas y accesorios" }
]
```

---

## Publicaciones

### GET `/publicaciones` — Pública

**Query params** (todos opcionales)

| Param | Ejemplo | Descripción |
|---|---|---|
| `categoria` | `1` | Filtra por id de categoría |
| `busqueda` | `taza` | Busca en el título |
| `orden` | `precio_asc` | `precio_asc`, `precio_desc` o `recientes` (por defecto) |
| `page` | `1` | Número de página (por defecto 1) |
| `limit` | `9` | Resultados por página (por defecto 9) |

**Response 200**
```json
{
  "total": 24,
  "page": 1,
  "limit": 9,
  "publicaciones": [
    {
      "id": 5,
      "titulo": "Taza de cerámica esmaltada",
      "precio": 12000,
      "stock": 5,
      "imagen_url": "https://ejemplo.cl/taza.jpg",
      "estado": "activa",
      "categoria": "Cerámica",
      "vendedor": "María Pérez"
    }
  ]
}
```

### GET `/publicaciones/:id` — Pública

**Response 200**
```json
{
  "id": 5,
  "titulo": "Taza de cerámica esmaltada",
  "descripcion": "Hecha a mano, apta para lavavajillas.",
  "precio": 12000,
  "stock": 5,
  "imagen_url": "https://ejemplo.cl/taza.jpg",
  "estado": "activa",
  "creado_en": "2026-11-07T15:30:00.000Z",
  "categoria": { "id": 1, "nombre": "Cerámica" },
  "vendedor": {
    "id": 1,
    "nombre": "María Pérez",
    "ciudad": "Valparaíso",
    "telefono": "+56912345678"
  }
}
```
**Errores:** `404` la publicación no existe.

### GET `/mis-publicaciones` — Privada

**Response 200:** arreglo de publicaciones del usuario autenticado, con el mismo formato de cada elemento de `GET /publicaciones`.
**Errores:** `401` token ausente o inválido.

### POST `/publicaciones` — Privada

**Request body**
```json
{
  "titulo": "Taza de cerámica esmaltada",
  "descripcion": "Hecha a mano, apta para lavavajillas.",
  "precio": 12000,
  "stock": 5,
  "categoria_id": 1,
  "imagen_url": "https://ejemplo.cl/taza.jpg"
}
```
`imagen_url` es opcional.

**Response 201**
```json
{
  "id": 5,
  "usuario_id": 1,
  "categoria_id": 1,
  "titulo": "Taza de cerámica esmaltada",
  "descripcion": "Hecha a mano, apta para lavavajillas.",
  "precio": 12000,
  "stock": 5,
  "imagen_url": "https://ejemplo.cl/taza.jpg",
  "estado": "activa",
  "creado_en": "2026-11-07T15:30:00.000Z"
}
```
**Errores:** `400` datos faltantes o inválidos · `401` token ausente o inválido.

### PUT `/publicaciones/:id` — Privada (dueño)

**Request body** (todos los campos opcionales)
```json
{
  "titulo": "Taza grande de cerámica",
  "descripcion": "Versión de 400 ml.",
  "precio": 14000,
  "stock": 3,
  "categoria_id": 1,
  "imagen_url": "https://ejemplo.cl/taza2.jpg",
  "estado": "pausada"
}
```
`estado` acepta `activa`, `pausada` o `agotada`.

**Response 200:** la publicación actualizada, con el mismo formato de la respuesta de `POST /publicaciones`.
**Errores:** `400` datos inválidos · `401` token ausente o inválido · `403` la publicación no pertenece al usuario · `404` no existe.

### DELETE `/publicaciones/:id` — Privada (dueño)

**Response 200**
```json
{ "mensaje": "Publicación eliminada" }
```
**Errores:** `401` token ausente o inválido · `403` la publicación no pertenece al usuario · `404` no existe.

---

## Favoritos

### GET `/favoritos` — Privada

**Response 200:** arreglo de publicaciones marcadas como favoritas por el usuario autenticado, con el mismo formato de cada elemento de `GET /publicaciones`.
**Errores:** `401` token ausente o inválido.

### POST `/favoritos/:publicacionId` — Privada

**Request:** sin body.

**Response 201**
```json
{ "usuario_id": 1, "publicacion_id": 5, "creado_en": "2026-11-07T16:00:00.000Z" }
```
**Errores:** `401` token ausente o inválido · `404` la publicación no existe · `409` ya está en favoritos.

### DELETE `/favoritos/:publicacionId` — Privada

**Response 200**
```json
{ "mensaje": "Favorito eliminado" }
```
**Errores:** `401` token ausente o inválido · `404` no estaba en favoritos.

---

## Formato de errores

Todas las respuestas de error usan el mismo formato:
```json
{ "error": "Descripción del problema" }
```

| Código | Significado |
|---|---|
| 400 | Datos faltantes o inválidos |
| 401 | Sin sesión o credenciales incorrectas |
| 403 | Sin permiso sobre el recurso |
| 404 | Recurso no encontrado |
| 409 | Conflicto (duplicado) |
| 500 | Error interno del servidor |
