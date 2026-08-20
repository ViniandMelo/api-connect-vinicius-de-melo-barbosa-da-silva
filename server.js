const express = require('express');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API Connect rodando com sucesso!' });
});

app.listen(PORT, () => {
  console.log(`API Connect rodando na porta ${PORT}`);
});