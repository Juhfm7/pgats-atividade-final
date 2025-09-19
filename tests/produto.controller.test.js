const sinon = require('sinon');
const produtoController = require('../controllers/produtoController.js');
const produtoModel = require('../models/produtoModel.js');

function mockResponse() {
  const res = {};
  res.statusCode = null;
  res.body = null;
  res.status = function(code) { this.statusCode = code; return this; };
  res.json = function(obj) { this.body = obj; return this; };
  res.send = function(obj) { this.body = obj; return this; };
  return res;
}

describe('ProdutoController com Sinon', () => {
  let sandbox;
  beforeEach(() => {
    sandbox = sinon.createSandbox();
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('listar retorna produtos', () => {
    const produtosMock = [{ id: 1, nome: 'Teste', quantidade: 1 }];
    sandbox.stub(produtoModel, 'listar').returns(produtosMock);
    const req = {};
    const res = mockResponse();
    produtoController.listar(req, res);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0].nome).toBe('Teste');
  });

  it('adicionar insere produto', () => {
    const produtoRetorno = { id: 2, nome: 'Novo', quantidade: 5 };
    sandbox.stub(produtoModel, 'adicionar').returns(produtoRetorno);
    const req = { body: { nome: 'Novo', quantidade: 5 } };
    const res = mockResponse();
    produtoController.adicionar(req, res);
    expect(res.statusCode).toBe(201);
    expect(res.body.nome).toBe('Novo');
  });

  it('adicionar retorna erro se faltar campos', () => {
    const req = { body: { nome: '' } };
    const res = mockResponse();
    produtoController.adicionar(req, res);
    expect(res.statusCode).toBe(400);
  });

  it('atualizar modifica produto existente', () => {
    const produtoAtualizado = { id: 1, nome: 'Alterado', quantidade: 10 };
    sandbox.stub(produtoModel, 'atualizar').returns(produtoAtualizado);
    const req = { params: { id: 1 }, body: { nome: 'Alterado', quantidade: 10 } };
    const res = mockResponse();
    produtoController.atualizar(req, res);
    expect(res.body.nome).toBe('Alterado');
    expect(res.body.quantidade).toBe(10);
  });

  it('atualizar retorna erro se produto não existe', () => {
    sandbox.stub(produtoModel, 'atualizar').returns(null);
    const req = { params: { id: 999 }, body: { nome: 'X' } };
    const res = mockResponse();
    produtoController.atualizar(req, res);
    expect(res.statusCode).toBe(404);
  });

  it('remover exclui produto existente', () => {
    sandbox.stub(produtoModel, 'remover').returns(true);
    const req = { params: { id: 1 } };
    const res = mockResponse();
    produtoController.remover(req, res);
    expect(res.statusCode).toBe(204);
  });

  it('remover retorna erro se produto não existe', () => {
    sandbox.stub(produtoModel, 'remover').returns(false);
    const req = { params: { id: 999 } };
    const res = mockResponse();
    produtoController.remover(req, res);
    expect(res.statusCode).toBe(404);
  });
});
