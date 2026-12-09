const publicaciones = require('../models/publicaciones');
const ApiError = require('../utils/ApiError');

// Autorización: solo el dueño de la publicación puede editarla o eliminarla.
// Debe usarse después de verificarToken y validarId('id').
const verificarDuenio = async (req, res, next) => {
  const publicacion = await publicaciones.buscarPorId(req.params.id);
  if (!publicacion) throw new ApiError(404, 'La publicación no existe');
  if (publicacion.usuario_id !== req.usuario.id) throw new ApiError(403, 'La publicación no te pertenece');
  req.publicacion = publicacion;
  next();
};

module.exports = verificarDuenio;
