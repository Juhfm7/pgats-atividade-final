const express = require('express');
const jwt = require('jsonwebtoken');
const produtoRoutes = require('./routes/produtoRoutes.js');
const app = express();
app.use(express.json());
const { graphqlHTTP } = require('express-graphql');
const { schema, root } = require('./graphql');

const SECRET = 'segredo_super_secreto';
const usuarios = [{ usuario: 'admin', senha: '1234' }];

function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    if (req.path === '/graphql') {
      throw new Error('Token não fornecido');
    }
    return res.status(401).json({ erro: 'Token não fornecido' });
  }
  jwt.verify(token, SECRET, (err, user) => {
    if (err) {
      if (req.path === '/graphql') {
        throw new Error('Token inválido');
      }
      return res.status(403).json({ erro: 'Token inválido' });
    }
    req.user = user;
    next();
  });
}

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body;
  const user = usuarios.find(u => u.usuario === usuario && u.senha === senha);
  if (!user) return res.status(401).json({ erro: 'Usuário ou senha inválidos' });
  const token = jwt.sign({ usuario: user.usuario }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});


app.use('/produtos', autenticarToken, produtoRoutes);
app.use('/graphql', graphqlHTTP((req) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  let user = null;
  if (token) {
    try {
      user = jwt.verify(token, SECRET);
    } catch (err) {
      // Token inválido
    }
  }
  return {
    schema,
    rootValue: root,
    graphiql: true,
    context: { user }
  };
}));

app.listen(3001, () => {
  console.log('API de estoque rodando na porta 3001');
});
