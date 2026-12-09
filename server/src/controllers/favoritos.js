const favoritos = require('../models/favoritos');
const publicaciones = require('../models/publicaciones');
const ApiError = require('../utils/ApiError');

const listar = async (req, res) => {
  res.json(await favoritos.listar(req.usuario.id));
};

const agregar = async (req, res) => {
  const { publicacionId } = req.params;
  if (!(await publicaciones.buscarPorId(publicacionId))) throw new ApiError(404, 'La publicación no existe');

  const favorito = await favoritos.agregar(req.usuario.id, publicacionId);
  if (!favorito) throw new ApiError(409, 'Ya está en favoritos');
  res.status(201).json(favorito);
};

const quitar = async (req, res) => {
  if (!(await favoritos.quitar(req.usuario.id, req.params.publicacionId))) {
    throw new ApiError(404, 'No estaba en favoritos');
  }
  res.json({ mensaje: 'Favorito eliminado' });
};

module.exports = { listar, agregar, quitar };
