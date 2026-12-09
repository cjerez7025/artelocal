const ApiError = require('../utils/ApiError');

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ESTADOS = ['activa', 'pausada', 'agotada'];

const vacio = (v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === '');
const esEnteroNoNegativo = (v) => Number.isInteger(Number(v)) && Number(v) >= 0 && v !== '' && v !== null && typeof v !== 'boolean';

const validarRegistro = (req, res, next) => {
  const { nombre, email, password } = req.body ?? {};
  if (vacio(nombre) || vacio(email) || vacio(password)) {
    return next(new ApiError(400, 'Nombre, email y contraseña son obligatorios'));
  }
  if (!EMAIL.test(email)) return next(new ApiError(400, 'El email no es válido'));
  if (String(password).length < 6) return next(new ApiError(400, 'La contraseña debe tener al menos 6 caracteres'));
  return next();
};

const validarLogin = (req, res, next) => {
  const { email, password } = req.body ?? {};
  if (vacio(email) || vacio(password)) return next(new ApiError(400, 'Email y contraseña son obligatorios'));
  return next();
};

const validarPerfil = (req, res, next) => {
  const { nombre } = req.body ?? {};
  if (nombre !== undefined && vacio(nombre)) return next(new ApiError(400, 'El nombre no puede quedar vacío'));
  return next();
};

// parcial = true en PUT (todos los campos son opcionales)
const validarPublicacion = (parcial) => (req, res, next) => {
  const b = req.body ?? {};

  if (!parcial && ['titulo', 'descripcion', 'precio', 'stock', 'categoria_id'].some((k) => vacio(b[k]))) {
    return next(new ApiError(400, 'Faltan datos obligatorios de la publicación'));
  }
  if (b.titulo !== undefined && (vacio(b.titulo) || String(b.titulo).length > 120)) {
    return next(new ApiError(400, 'El título es obligatorio y admite hasta 120 caracteres'));
  }
  if (b.descripcion !== undefined && vacio(b.descripcion)) return next(new ApiError(400, 'La descripción no puede quedar vacía'));
  if (b.precio !== undefined && !esEnteroNoNegativo(b.precio)) return next(new ApiError(400, 'El precio debe ser un entero mayor o igual a 0'));
  if (b.stock !== undefined && !esEnteroNoNegativo(b.stock)) return next(new ApiError(400, 'El stock debe ser un entero mayor o igual a 0'));
  if (b.categoria_id !== undefined && !esEnteroNoNegativo(b.categoria_id)) return next(new ApiError(400, 'Categoría inválida'));
  if (b.estado !== undefined && !ESTADOS.includes(b.estado)) return next(new ApiError(400, 'Estado inválido (activa, pausada o agotada)'));

  // normaliza tipos numéricos que pudieran llegar como texto
  ['precio', 'stock', 'categoria_id'].forEach((k) => { if (b[k] !== undefined) b[k] = Number(b[k]); });
  return next();
};

// Valida que el parámetro de ruta sea un entero positivo (:id, :publicacionId)
const validarId = (nombre) => (req, res, next) => {
  const valor = req.params[nombre];
  if (!/^\d+$/.test(valor) || Number(valor) < 1 || Number(valor) > 2147483647) {
    return next(new ApiError(400, 'El id debe ser un número entero positivo'));
  }
  req.params[nombre] = Number(valor);
  return next();
};

module.exports = { validarRegistro, validarLogin, validarPerfil, validarPublicacion, validarId };
