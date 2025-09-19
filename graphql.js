const { buildSchema } = require('graphql');
const produtoModel = require('./models/produtoModel');

const schema = buildSchema(`
  type Produto {
    id: ID!
    nome: String!
    quantidade: Int!
  }
  type Query {
    produtos: [Produto]
    produto(id: ID!): Produto
  }
  type Mutation {
    adicionarProduto(nome: String!, quantidade: Int!): Produto
    atualizarProduto(id: ID!, nome: String, quantidade: Int): Produto
    removerProduto(id: ID!): Boolean
  }
`);

const root = {
  produtos: (args, context) => {
    if (!context.user) throw new Error('Não autenticado');
    return produtoModel.listar();
  },
  produto: ({ id }, context) => {
    if (!context.user) throw new Error('Não autenticado');
    return produtoModel.listar().find(p => p.id == id);
  },
  adicionarProduto: ({ nome, quantidade }, context) => {
    if (!context.user) throw new Error('Não autenticado');
    return produtoModel.adicionar({ nome, quantidade });
  },
  atualizarProduto: ({ id, nome, quantidade }, context) => {
    if (!context.user) throw new Error('Não autenticado');
    return produtoModel.atualizar(Number(id), { nome, quantidade });
  },
  removerProduto: ({ id }, context) => {
    if (!context.user) throw new Error('Não autenticado');
    return produtoModel.remover(Number(id));
  },
};

module.exports = { schema, root };
