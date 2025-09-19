    describe('API de Estoque - Testes Externos', () => {
const request = require('supertest');
const app = require('../app.test.js');

  let token;
  beforeAll(async () => {
    const res = await request(app)
      .post('/login')
      .send({ usuario: 'admin', senha: '1234' });
    token = res.body.token;
  });

  it('deve autenticar e retornar um token', async () => {
    expect(token).toBeDefined();
  });

  it('deve adicionar um produto', async () => {
    const res = await request(app)
      .post('/produtos')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Caneta', quantidade: 10 });
    expect(res.statusCode).toBe(201);
    expect(res.body.nome).toBe('Caneta');
  });

  it('deve listar produtos', async () => {
    const res = await request(app)
      .get('/produtos')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('deve atualizar um produto', async () => {
    const res = await request(app)
      .put('/produtos/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Caneta Azul', quantidade: 20 });
    expect(res.statusCode).toBe(200);
    expect(res.body.nome).toBe('Caneta Azul');
    expect(res.body.quantidade).toBe(20);
  });

  it('deve remover um produto', async () => {
    const res = await request(app)
      .delete('/produtos/1')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(204);
  });

  it('deve retornar erro ao acessar sem token', async () => {
    const res = await request(app)
      .get('/produtos');
    expect(res.statusCode).toBe(401);
  });
});
