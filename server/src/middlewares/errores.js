const ApiError = require('../utils/ApiError');

const rutaNoEncontrada = (req, res, next) => next(new ApiError(404, 'Ruta no encontrada'));

// Todos los errores salen con el formato { error: "mensaje" } del contrato de la API
// eslint-disable-next-line no-unused-vars
const manejarErrores = (err, req, res, next) => {
  if (err instanceof ApiError) return res.status(err.status).json({ error: err.message });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido' });
  if (err.code === '23505') return res.status(409).json({ error: 'El recurso ya existe' });
  if (err.code === '23503') return res.status(400).json({ error: 'Referencia a un recurso inexistente' });

  if (process.env.NODE_ENV !== 'test') console.error(err);
  return res.status(500).json({ error: 'Error interno del servidor' });
};

module.exports = { rutaNoEncontrada, manejarErrores };
