const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const validateUser = require("../middlewares/validateUser");

const router = express.Router();

/**
 * 🔐 Регистрация
 */
router.post("/register", validateUser, async (req, res) => {
  const { username, password } = req.body;

  // хешируем пароль
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = User.create({
    username,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role, // 👈 Берем роль из объекта пользователя
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    path: "/",
  });

  res.status(201).json({
    message: "User registered and logged in",
    user: { id: user.id, username: user.username },
  });
});

/**
 * 🔐 Логин
 */
router.post("/login", validateUser, async (req, res) => {
  const { username, password } = req.body;

  const user = User.getAll().find((u) => u.username === username);
  if (!user) {
    return res.status(401).send("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).send("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role, // 👈 Берем роль из объекта пользователя
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    path: "/",
  });

  res.send("Logged in successfully");
});

/**
 * 🚪 Logout
 */
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.send("Logged out");
});

module.exports = router;
