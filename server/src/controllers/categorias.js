const categorias = require('../models/categorias');

const listar = async (req, res) => {
  res.json(await categorias.listar());
};

module.exports = { listar };
