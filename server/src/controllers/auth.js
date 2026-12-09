const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarios = require('../models/usuarios');
const ApiError = require('../utils/ApiError');

const registro = async (req, res) => {
  const { nombre, email, password, ciudad, telefono } = req.body;
  if (await usuarios.buscarPorEmail(email)) throw new ApiError(409, 'El email ya está registrado');

  const passwordHash = await bcrypt.hash(password, 10);
  const usuario = await usuarios.crear({ nombre: nombre.trim(), email: email.trim(), passwordHash, ciudad, telefono });
  res.status(201).json(usuario);
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const usuario = await usuarios.buscarPorEmail(email.trim());
  const coincide = usuario && (await bcrypt.compare(password, usuario.password));
  if (!coincide) throw new ApiError(401, 'Email o contraseña incorrectos');

  const token = jwt.sign({ id: usuario.id, email: usuario.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } });
};

module.exports = { registro, login };
