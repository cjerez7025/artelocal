const { Router } = require('express');
const auth = require('../controllers/auth');
const usuarios = require('../controllers/usuarios');
const categorias = require('../controllers/categorias');
const publicaciones = require('../controllers/publicaciones');
const favoritos = require('../controllers/favoritos');
const verificarToken = require('../middlewares/verificarToken');
const verificarDuenio = require('../middlewares/verificarDuenio');
const { validarRegistro, validarLogin, validarPerfil, validarPublicacion, validarId } = require('../middlewares/validaciones');

const router = Router();

// ---- Públicas ----
router.post('/registro', validarRegistro, auth.registro);
router.post('/login', validarLogin, auth.login);
router.get('/categorias', categorias.listar);
router.get('/publicaciones', publicaciones.listar);
router.get('/publicaciones/:id', validarId('id'), publicaciones.obtener);

// ---- Privadas (requieren token) ----
router.get('/perfil', verificarToken, usuarios.obtenerPerfil);
router.put('/perfil', verificarToken, validarPerfil, usuarios.actualizarPerfil);

router.get('/mis-publicaciones', verificarToken, publicaciones.misPublicaciones);
router.post('/publicaciones', verificarToken, validarPublicacion(false), publicaciones.crear);
router.put('/publicaciones/:id', verificarToken, validarId('id'), verificarDuenio, validarPublicacion(true), publicaciones.actualizar);
router.delete('/publicaciones/:id', verificarToken, validarId('id'), verificarDuenio, publicaciones.eliminar);

router.get('/favoritos', verificarToken, favoritos.listar);
router.post('/favoritos/:publicacionId', verificarToken, validarId('publicacionId'), favoritos.agregar);
router.delete('/favoritos/:publicacionId', verificarToken, validarId('publicacionId'), favoritos.quitar);

module.exports = router;
