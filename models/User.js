let nextId = 3;

// временные данные (имитация БД)
let users = [
  {
    id: 1,
    email: "admin@test.com",
    username: "admin",
    password: "hashed-password-1", // ⚠️ тут в реальности bcrypt hash
    role: "admin",
  },
  {
    id: 2,
    email: "user@test.com",
    username: "user",
    password: "hashed-password-2", // ⚠️ тут в реальности bcrypt hash
    role: "user",
  },
];

// получить всех пользователей
function getAll() {
  return users;
}

// получить пользователя по ID
function getById(id) {
  return users.find((u) => u.id === id);
}

// получить пользователя по email (для Passport)
function getByEmail(email) {
  return users.find((u) => u.email === email);
}

// создать пользователя
function create(data) {
  const user = {
    id: nextId++,
    email: data.email,
    username: data.username || data.email,
    password: data.password, // сюда приходит УЖЕ захешированный пароль
    role: data.role || "user",
  };

  users.push(user);
  return user;
}

// обновить пользователя
function update(id, data) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  users[index] = {
    ...users[index],
    email: data.email ?? users[index].email,
    username: data.username ?? users[index].username,
    password: data.password ?? users[index].password,
    role: data.role ?? users[index].role,
  };

  return users[index];
}

// удалить пользователя
function remove(id) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  getByEmail,
  create,
  update,
  remove,
};
