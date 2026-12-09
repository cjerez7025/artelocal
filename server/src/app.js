require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { rutaNoEncontrada, manejarErrores } = require('./middlewares/errores');

const app = express();

// CORS: permite las consultas del frontend (otro origen). CORS_ORIGIN acepta varios orígenes separados por coma.
const origenes = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim()) : '*';
app.use(cors({ origin: origenes }));
app.use(express.json());
// En Express 5 req.body es undefined cuando la petición no trae cuerpo
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.get('/api', (req, res) => res.json({ mensaje: 'API de ArteLocal funcionando' }));
app.use('/api', routes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

module.exports = app;
