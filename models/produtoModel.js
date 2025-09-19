// Modelo de Produto em memória
let produtos = [];
let idAtual = 1;

module.exports = {
  listar() {
    return produtos;
  },
  adicionar({ nome, quantidade }) {
    const produto = { id: idAtual++, nome, quantidade };
    produtos.push(produto);
    return produto;
  },
  atualizar(id, { nome, quantidade }) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return null;
    if (nome) produto.nome = nome;
    if (quantidade != null) produto.quantidade = quantidade;
    return produto;
  },
  remover(id) {
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) return false;
    produtos.splice(index, 1);
    return true;
  }
};
