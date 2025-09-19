const produtoModel = require('../models/produtoModel.js');

const produtoController = {
  listar(req, res) {
    res.json(produtoModel.listar());
  },
  adicionar(req, res) {
    const { nome, quantidade } = req.body;
    if (!nome || quantidade == null) return res.status(400).json({ erro: 'Nome e quantidade são obrigatórios' });
    const produto = produtoModel.adicionar({ nome, quantidade });
    res.status(201).json(produto);
  },
  atualizar(req, res) {
    const id = parseInt(req.params.id);
    const { nome, quantidade } = req.body;
    const produto = produtoModel.atualizar(id, { nome, quantidade });
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.json(produto);
  },
  remover(req, res) {
    const id = parseInt(req.params.id);
    const removido = produtoModel.remover(id);
    if (!removido) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.status(204).send();
  }
};

module.exports = produtoController;
