const request = require('supertest');
const app = require('../app.test.js');

describe('GraphQL API de Estoque', () => {
  let token;
  beforeAll(async () => {
    const res = await request(app)
      .post('/login')
      .send({ usuario: 'admin', senha: '1234' });
    token = res.body.token;
  });

  it('consulta lista de produtos', async () => {
    const query = '{ produtos { id nome quantidade } }';
    const res = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query });
    if (!res.body.data || !res.body.data.produtos) {
      console.error('GraphQL response:', res.body);
    }
    expect(res.body.data).toBeDefined();
    expect(res.body.data.produtos).toBeDefined();
    expect(Array.isArray(res.body.data.produtos)).toBe(true);
  });

  it('adiciona produto via mutation', async () => {
    const mutation = 'mutation { adicionarProduto(nome: "GraphQL", quantidade: 7) { id nome quantidade } }';
    const res = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query: mutation });
    if (!res.body.data || !res.body.data.adicionarProduto) {
      console.error('GraphQL response:', res.body);
    }
    expect(res.body.data).toBeDefined();
    expect(res.body.data.adicionarProduto).toBeDefined();
    expect(res.body.data.adicionarProduto.nome).toBe('GraphQL');
    expect(res.body.data.adicionarProduto.quantidade).toBe(7);
  });

  it('atualiza produto via mutation', async () => {
    // Adiciona produto para garantir id
    const addMutation = 'mutation { adicionarProduto(nome: "Teste", quantidade: 1) { id } }';
    const addRes = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query: addMutation });
    if (!addRes.body.data || !addRes.body.data.adicionarProduto) {
      console.error('GraphQL response:', addRes.body);
    }
    const id = addRes.body.data.adicionarProduto && addRes.body.data.adicionarProduto.id;
    const mutation = `mutation { atualizarProduto(id: ${id}, nome: "Alterado", quantidade: 99) { id nome quantidade } }`;
    const res = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query: mutation });
    if (!res.body.data || !res.body.data.atualizarProduto) {
      console.error('GraphQL response:', res.body);
    }
    expect(res.body.data).toBeDefined();
    expect(res.body.data.atualizarProduto).toBeDefined();
    expect(res.body.data.atualizarProduto.nome).toBe('Alterado');
    expect(res.body.data.atualizarProduto.quantidade).toBe(99);
  });

  it('remove produto via mutation', async () => {
    // Adiciona produto para garantir id
    const addMutation = 'mutation { adicionarProduto(nome: "Remover", quantidade: 2) { id } }';
    const addRes = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query: addMutation });
    if (!addRes.body.data || !addRes.body.data.adicionarProduto) {
      console.error('GraphQL response:', addRes.body);
    }
    const id = addRes.body.data.adicionarProduto && addRes.body.data.adicionarProduto.id;
    const mutation = `mutation { removerProduto(id: ${id}) }`;
    const res = await request(app)
      .post('/graphql')
  .set('Authorization', `Bearer ${token}`)
  .set('Content-Type', 'application/json')
  .send({ query: mutation });
    if (!res.body.data || !res.body.data.removerProduto) {
      console.error('GraphQL response:', res.body);
    }
    expect(res.body.data).toBeDefined();
    expect(res.body.data.removerProduto).toBe(true);
  });
});
