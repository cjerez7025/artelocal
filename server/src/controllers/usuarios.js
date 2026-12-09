const usuarios = require('../models/usuarios');
const ApiError = require('../utils/ApiError');

const obtenerPerfil = async (req, res) => {
  const usuario = await usuarios.buscarPorId(req.usuario.id);
  if (!usuario) throw new ApiError(401, 'El usuario de la sesión ya no existe');
  res.json(usuario);
};

const actualizarPerfil = async (req, res) => {
  const usuario = await usuarios.actualizar(req.usuario.id, req.body);
  if (!usuario) throw new ApiError(401, 'El usuario de la sesión ya no existe');
  res.json(usuario);
};

module.exports = { obtenerPerfil, actualizarPerfil };
