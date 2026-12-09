const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');

// Exige "Authorization: Bearer <token>" y deja el usuario en req.usuario
const verificarToken = (req, res, next) => {
  const cabecera = req.headers.authorization;
  if (!cabecera || !cabecera.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Token no proporcionado'));
  }

  try {
    const payload = jwt.verify(cabecera.slice(7), process.env.JWT_SECRET);
    req.usuario = { id: payload.id, email: payload.email };
    return next();
  } catch {
    return next(new ApiError(401, 'Token inválido o expirado'));
  }
};

module.exports = verificarToken;
