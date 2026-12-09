const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Se simulan la conexión y los modelos: los tests ejercitan rutas, middlewares, JWT y controladores
jest.mock('../src/config/db', () => ({ query: jest.fn() }));
jest.mock('../src/models/usuarios');

const usuarios = require('../src/models/usuarios');
const app = require('../src/app');

const tokenDe = (id = 1) => jwt.sign({ id, email: 'maria@ejemplo.cl' }, process.env.JWT_SECRET, { expiresIn: '1h' });

beforeEach(() => jest.resetAllMocks());

describe('POST /api/registro', () => {
  const datos = { nombre: 'María Pérez', email: 'maria@ejemplo.cl', password: 'clave1234', ciudad: 'Valparaíso' };

  it('201: registra un usuario nuevo', async () => {
    usuarios.buscarPorEmail.mockResolvedValue(null);
    usuarios.crear.mockResolvedValue({ id: 1, nombre: datos.nombre, email: datos.email, ciudad: 'Valparaíso', telefono: null });

    const res = await request(app).post('/api/registro').send(datos);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: 1, email: 'maria@ejemplo.cl' });
    expect(res.body.password).toBeUndefined();
    // la contraseña se guarda encriptada, nunca en texto plano
    const { passwordHash } = usuarios.crear.mock.calls[0][0];
    expect(passwordHash).not.toBe(datos.password);
    expect(await bcrypt.compare(datos.password, passwordHash)).toBe(true);
  });

  it('400: faltan datos obligatorios', async () => {
    const res = await request(app).post('/api/registro').send({ email: 'maria@ejemplo.cl' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('400: email inválido o contraseña corta', async () => {
    const a = await request(app).post('/api/registro').send({ ...datos, email: 'no-es-un-email' });
    const b = await request(app).post('/api/registro').send({ ...datos, password: '123' });
    expect(a.status).toBe(400);
    expect(b.status).toBe(400);
  });

  it('409: el email ya está registrado', async () => {
    usuarios.buscarPorEmail.mockResolvedValue({ id: 9, email: datos.email });
    const res = await request(app).post('/api/registro').send(datos);
    expect(res.status).toBe(409);
  });
});

describe('POST /api/login', () => {
  it('200: devuelve un token JWT válido con credenciales correctas', async () => {
    usuarios.buscarPorEmail.mockResolvedValue({
      id: 1, nombre: 'María Pérez', email: 'maria@ejemplo.cl', password: await bcrypt.hash('clave1234', 4),
    });

    const res = await request(app).post('/api/login').send({ email: 'maria@ejemplo.cl', password: 'clave1234' });

    expect(res.status).toBe(200);
    expect(res.body.usuario).toEqual({ id: 1, nombre: 'María Pérez', email: 'maria@ejemplo.cl' });
    expect(jwt.verify(res.body.token, process.env.JWT_SECRET)).toMatchObject({ id: 1 });
  });

  it('401: contraseña incorrecta', async () => {
    usuarios.buscarPorEmail.mockResolvedValue({ id: 1, email: 'maria@ejemplo.cl', password: await bcrypt.hash('otra', 4) });
    const res = await request(app).post('/api/login').send({ email: 'maria@ejemplo.cl', password: 'clave1234' });
    expect(res.status).toBe(401);
  });

  it('401: usuario inexistente', async () => {
    usuarios.buscarPorEmail.mockResolvedValue(null);
    const res = await request(app).post('/api/login').send({ email: 'nadie@ejemplo.cl', password: 'clave1234' });
    expect(res.status).toBe(401);
  });

  it('400: faltan credenciales', async () => {
    const res = await request(app).post('/api/login').send({});
    expect(res.status).toBe(400);
  });
});

describe('GET /api/perfil (ruta privada)', () => {
  it('401: sin token', async () => {
    const res = await request(app).get('/api/perfil');
    expect(res.status).toBe(401);
  });

  it('401: token inválido', async () => {
    const res = await request(app).get('/api/perfil').set('Authorization', 'Bearer token.falso.aqui');
    expect(res.status).toBe(401);
  });

  it('401: token firmado con otro secreto', async () => {
    const ajeno = jwt.sign({ id: 1 }, 'otro_secreto');
    const res = await request(app).get('/api/perfil').set('Authorization', `Bearer ${ajeno}`);
    expect(res.status).toBe(401);
  });

  it('200: devuelve el perfil con un token válido', async () => {
    usuarios.buscarPorId.mockResolvedValue({ id: 1, nombre: 'María Pérez', email: 'maria@ejemplo.cl' });
    const res = await request(app).get('/api/perfil').set('Authorization', `Bearer ${tokenDe(1)}`);
    expect(res.status).toBe(200);
    expect(res.body.nombre).toBe('María Pérez');
    expect(usuarios.buscarPorId).toHaveBeenCalledWith(1);
  });
});

describe('CORS y rutas inexistentes', () => {
  it('incluye la cabecera Access-Control-Allow-Origin', async () => {
    const res = await request(app).get('/api').set('Origin', 'http://localhost:5173');
    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBeDefined();
  });

  it('404: ruta inexistente', async () => {
    const res = await request(app).get('/api/no-existe');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Ruta no encontrada' });
  });
});
