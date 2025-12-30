// controllers/userController.js
const User = require("../models/User");

// GET /users
exports.getAll = async (req, res, next) => {
  try {
    const users = await User.getAll();
    res.json({ code: 200, data: users });
  } catch (error) {
    next(error);
  }
};

// GET /users/:userId
exports.getById = async (req, res, next) => {
  try {
    const id = req.params.userId;
    const user = await User.getById(id);

    if (!user) {
      return res.status(404).json({ code: 404, message: "User not found" });
    }

    res.json({ code: 200, data: user });
  } catch (error) {
    next(error);
  }
};

// POST /users
exports.create = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ code: 201, message: "User created", data: user });
  } catch (error) {
    next(error);
  }
};

// PUT /users/:userId
exports.update = async (req, res, next) => {
  try {
    const id = req.params.userId;
    const updated = await User.update(id, req.body);

    if (!updated) {
      return res.status(404).json({ code: 404, message: "User not found" });
    }

    res.json({ code: 200, message: "User updated", data: updated });
  } catch (error) {
    next(error);
  }
};

// DELETE /users/:userId
exports.remove = async (req, res, next) => {
  try {
    const id = req.params.userId;
    const success = await User.remove(id);

    if (!success) {
      return res.status(404).json({ code: 404, message: "User not found" });
    }

    res.json({ code: 200, message: "User deleted" });
  } catch (error) {
    next(error);
  }
};
