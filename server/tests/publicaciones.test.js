const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../src/config/db', () => ({ query: jest.fn() }));
jest.mock('../src/models/publicaciones');
jest.mock('../src/models/categorias');
jest.mock('../src/models/favoritos');

const publicaciones = require('../src/models/publicaciones');
const categorias = require('../src/models/categorias');
const favoritos = require('../src/models/favoritos');
const app = require('../src/app');

const tokenDe = (id) => jwt.sign({ id, email: `u${id}@ejemplo.cl` }, process.env.JWT_SECRET, { expiresIn: '1h' });
const auth = (id = 1) => ({ Authorization: `Bearer ${tokenDe(id)}` });

const nueva = { titulo: 'Taza esmaltada', descripcion: 'Hecha a mano', precio: 12000, stock: 5, categoria_id: 1 };

beforeEach(() => jest.resetAllMocks());

describe('GET /api/publicaciones (pública)', () => {
  it('200: lista con total y paginación', async () => {
    publicaciones.listar.mockResolvedValue({ total: 1, publicaciones: [{ id: 5, titulo: 'Taza' }] });

    const res = await request(app).get('/api/publicaciones?categoria=1&orden=precio_asc&page=2&limit=6');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ total: 1, page: 2, limit: 6, publicaciones: [{ id: 5, titulo: 'Taza' }] });
    expect(publicaciones.listar).toHaveBeenCalledWith(expect.objectContaining({ categoria: 1, orden: 'precio_asc', page: 2, limit: 6 }));
  });

  it('400: parámetros de consulta inválidos', async () => {
    const a = await request(app).get('/api/publicaciones?orden=aleatorio');
    const b = await request(app).get('/api/publicaciones?page=-3');
    expect(a.status).toBe(400);
    expect(b.status).toBe(400);
  });
});

describe('GET /api/publicaciones/:id (pública)', () => {
  it('200: devuelve el detalle', async () => {
    publicaciones.obtenerDetalle.mockResolvedValue({ id: 5, titulo: 'Taza' });
    const res = await request(app).get('/api/publicaciones/5');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(5);
  });

  it('404: no existe', async () => {
    publicaciones.obtenerDetalle.mockResolvedValue(null);
    const res = await request(app).get('/api/publicaciones/999');
    expect(res.status).toBe(404);
  });

  it('400: id que no es un número', async () => {
    const res = await request(app).get('/api/publicaciones/abc');
    expect(res.status).toBe(400);
  });
});

describe('POST /api/publicaciones (privada)', () => {
  it('401: sin token', async () => {
    const res = await request(app).post('/api/publicaciones').send(nueva);
    expect(res.status).toBe(401);
    expect(publicaciones.crear).not.toHaveBeenCalled();
  });

  it('400: datos faltantes o inválidos', async () => {
    const a = await request(app).post('/api/publicaciones').set(auth()).send({ titulo: 'Solo título' });
    const b = await request(app).post('/api/publicaciones').set(auth()).send({ ...nueva, precio: -5 });
    expect(a.status).toBe(400);
    expect(b.status).toBe(400);
  });

  it('400: la categoría no existe', async () => {
    categorias.existe.mockResolvedValue(false);
    const res = await request(app).post('/api/publicaciones').set(auth()).send(nueva);
    expect(res.status).toBe(400);
  });

  it('201: crea la publicación a nombre del usuario del token', async () => {
    categorias.existe.mockResolvedValue(true);
    publicaciones.crear.mockResolvedValue({ id: 7, usuario_id: 3, ...nueva, estado: 'activa' });

    const res = await request(app).post('/api/publicaciones').set(auth(3)).send(nueva);

    expect(res.status).toBe(201);
    expect(res.body.id).toBe(7);
    expect(publicaciones.crear).toHaveBeenCalledWith(expect.objectContaining({ usuario_id: 3, titulo: 'Taza esmaltada' }));
  });
});

describe('PUT y DELETE /api/publicaciones/:id (solo el dueño)', () => {
  it('404: la publicación no existe', async () => {
    publicaciones.buscarPorId.mockResolvedValue(null);
    const res = await request(app).put('/api/publicaciones/99').set(auth(1)).send({ titulo: 'Nuevo' });
    expect(res.status).toBe(404);
  });

  it('403: editar una publicación ajena', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5, usuario_id: 2 });
    const res = await request(app).put('/api/publicaciones/5').set(auth(1)).send({ titulo: 'Nuevo' });
    expect(res.status).toBe(403);
    expect(publicaciones.actualizar).not.toHaveBeenCalled();
  });

  it('200: el dueño edita su publicación', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5, usuario_id: 1 });
    publicaciones.actualizar.mockResolvedValue({ id: 5, usuario_id: 1, titulo: 'Nuevo' });
    const res = await request(app).put('/api/publicaciones/5').set(auth(1)).send({ titulo: 'Nuevo' });
    expect(res.status).toBe(200);
    expect(res.body.titulo).toBe('Nuevo');
  });

  it('403: eliminar una publicación ajena', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5, usuario_id: 2 });
    const res = await request(app).delete('/api/publicaciones/5').set(auth(1));
    expect(res.status).toBe(403);
    expect(publicaciones.eliminar).not.toHaveBeenCalled();
  });

  it('200: el dueño elimina su publicación', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5, usuario_id: 1 });
    publicaciones.eliminar.mockResolvedValue(true);
    const res = await request(app).delete('/api/publicaciones/5').set(auth(1));
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ mensaje: 'Publicación eliminada' });
  });
});

describe('/api/favoritos (privadas)', () => {
  it('401: sin token', async () => {
    const res = await request(app).get('/api/favoritos');
    expect(res.status).toBe(401);
  });

  it('201: agrega un favorito', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5 });
    favoritos.agregar.mockResolvedValue({ usuario_id: 1, publicacion_id: 5, creado_en: '2026-12-08T10:00:00.000Z' });
    const res = await request(app).post('/api/favoritos/5').set(auth(1));
    expect(res.status).toBe(201);
    expect(res.body.publicacion_id).toBe(5);
  });

  it('404: favorito de una publicación inexistente', async () => {
    publicaciones.buscarPorId.mockResolvedValue(null);
    const res = await request(app).post('/api/favoritos/5').set(auth(1));
    expect(res.status).toBe(404);
  });

  it('409: ya estaba en favoritos', async () => {
    publicaciones.buscarPorId.mockResolvedValue({ id: 5 });
    favoritos.agregar.mockResolvedValue(null);
    const res = await request(app).post('/api/favoritos/5').set(auth(1));
    expect(res.status).toBe(409);
  });

  it('200 / 404: quitar un favorito existente y uno que no estaba', async () => {
    favoritos.quitar.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    const ok = await request(app).delete('/api/favoritos/5').set(auth(1));
    const noEstaba = await request(app).delete('/api/favoritos/5').set(auth(1));
    expect(ok.status).toBe(200);
    expect(noEstaba.status).toBe(404);
  });
});

describe('errores inesperados', () => {
  it('500: un fallo de la base de datos no filtra detalles internos', async () => {
    publicaciones.obtenerDetalle.mockRejectedValue(new Error('connection refused a 10.0.0.5'));
    const res = await request(app).get('/api/publicaciones/5');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: 'Error interno del servidor' });
  });
});
