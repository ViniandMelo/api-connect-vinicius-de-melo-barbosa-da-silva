// src/controllers/userController.js
const { users, getNextId } = require('../data/users');

// GET /users - Lista todos os usuários (200 OK)
const getUsers = (req, res) => {
  return res.status(200).json(users);
};

// POST /users - Cadastra um novo usuário (201 Created)
const createUser = (req, res) => {
  const { name, email } = req.body;

  // Validação de presença dos campos obrigatórios
  if (!name || !email) {
    return res.status(400).json({
      error: 'Os campos "name" e "email" são obrigatórios para realizar o cadastro.'
    });
  }

  // Validação básica do formato de e-mail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'O e-mail fornecido possui um formato inválido.'
    });
  }

  const newUser = {
    id: getNextId(),
    name: name.trim(),
    email: email.trim()
  };

  users.push(newUser);

  return res.status(201).json({ data: newUser });
};

// GET /users/:id - Busca um único usuário por ID
const getUserById = (req, res) => {
  const userId = parseInt(req.params.id, 10);

  // Busca o usuário na estrutura em memória
  const user = users.find(u => u.id === userId);

  // Tratamento de erro: ID não encontrado no sistema
  if (!user) {
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }

  return res.status(200).json(user);
};

// PUT /users/:id - Atualiza os dados de um usuário existente
const updateUser = (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const { name, email } = req.body;

  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }

  users[userIndex] = {
    ...users[userIndex],
    ...(name && { name }),
    ...(email && { email })
  };

  return res.status(200).json(users[userIndex]);
};

// DELETE /users/:id - Remove um usuário do sistema
const deleteUser = (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }

  users.splice(userIndex, 1);

  return res.status(200).json({ message: 'Usuário removido com sucesso' });
};

module.exports = {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser
};