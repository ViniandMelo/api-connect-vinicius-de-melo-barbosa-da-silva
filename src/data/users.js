let users = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana.silva@exemplo.com"
  },
  {
    id: 2,
    name: "Carlos Eduardo",
    email: "carlos.eduardo@exemplo.com"
  }
];

let currentId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;

const getNextId = () => {
  currentId += 1;
  return currentId;
};

module.exports = {
  users,
  getNextId
};