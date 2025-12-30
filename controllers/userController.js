// controllers/userController.js
const User = require("../models/User");

// GET /users
exports.getAll = (req, res) => {
  const users = User.getAll();
  res.json({ code: 200, data: users });
};

// GET /users/:userId
exports.getById = (req, res) => {
  const id = Number(req.params.userId);
  const user = User.getById(id);

  if (!user) {
    return res.status(404).json({ code: 404, message: "User not found" });
  }

  res.json({ code: 200, data: user });
};

// POST /users
exports.create = (req, res) => {
  const user = User.create(req.body);
  res.status(201).json({ code: 201, message: "User created", data: user });
};

// PUT /users/:userId
exports.update = (req, res) => {
  const id = Number(req.params.userId);
  const updated = User.update(id, req.body);

  if (!updated) {
    return res.status(404).json({ code: 404, message: "User not found" });
  }

  res.json({ code: 200, message: "User updated", data: updated });
};

// DELETE /users/:userId
exports.remove = (req, res) => {
  const id = Number(req.params.userId);
  const success = User.remove(id);

  if (!success) {
    return res.status(404).json({ code: 404, message: "User not found" });
  }

  res.json({ code: 200, message: "User deleted" });
};
