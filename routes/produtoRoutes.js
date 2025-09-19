const express = require('express');
const produtoController = require('../controllers/produtoController.js');

const router = express.Router();

router.get('/', produtoController.listar);
router.post('/', produtoController.adicionar);
router.put('/:id', produtoController.atualizar);
router.delete('/:id', produtoController.remover);

module.exports = router;
