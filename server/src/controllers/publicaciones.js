const categorias = require('../models/categorias');
const publicaciones = require('../models/publicaciones');
const ApiError = require('../utils/ApiError');

const ORDENES = ['recientes', 'precio_asc', 'precio_desc'];

const entero = (valor, porDefecto, { min = 1, max = Infinity } = {}) => {
  if (valor === undefined || valor === '') return porDefecto;
  const n = Number(valor);
  if (!Number.isInteger(n) || n < min || n > max) throw new ApiError(400, 'Parámetro de consulta inválido');
  return n;
};

const listar = async (req, res) => {
  const { categoria, busqueda, orden = 'recientes' } = req.query;
  if (!ORDENES.includes(orden)) throw new ApiError(400, 'Orden inválido (recientes, precio_asc o precio_desc)');

  const page = entero(req.query.page, 1);
  const limit = entero(req.query.limit, 9, { max: 50 });
  const filtros = {
    categoria: categoria ? entero(categoria, undefined, { max: 2147483647 }) : undefined,
    busqueda: typeof busqueda === 'string' ? busqueda.trim() : undefined,
    orden,
    page,
    limit,
  };

  const { total, publicaciones: lista } = await publicaciones.listar(filtros);
  res.json({ total, page, limit, publicaciones: lista });
};

const obtener = async (req, res) => {
  const publicacion = await publicaciones.obtenerDetalle(req.params.id);
  if (!publicacion) throw new ApiError(404, 'La publicación no existe');
  res.json(publicacion);
};

const misPublicaciones = async (req, res) => {
  res.json(await publicaciones.listarPorUsuario(req.usuario.id));
};

const crear = async (req, res) => {
  const { titulo, descripcion, precio, stock, categoria_id, imagen_url } = req.body;
  if (!(await categorias.existe(categoria_id))) throw new ApiError(400, 'La categoría no existe');

  const nueva = await publicaciones.crear({
    usuario_id: req.usuario.id,
    categoria_id,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    precio,
    stock,
    imagen_url: imagen_url || null,
  });
  res.status(201).json(nueva);
};

// verificarDuenio ya comprobó que existe y que pertenece al usuario
const actualizar = async (req, res) => {
  if (req.body.categoria_id !== undefined && !(await categorias.existe(req.body.categoria_id))) {
    throw new ApiError(400, 'La categoría no existe');
  }
  res.json(await publicaciones.actualizar(req.params.id, req.body));
};

const eliminar = async (req, res) => {
  await publicaciones.eliminar(req.params.id);
  res.json({ mensaje: 'Publicación eliminada' });
};

module.exports = { listar, obtener, misPublicaciones, crear, actualizar, eliminar };
