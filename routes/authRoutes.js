const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const validateUser = require("../middlewares/validateUser");

const router = express.Router();

/**
 * 🔐 Регистрация
 */
router.post("/register", validateUser, async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // хешируем пароль
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        role: user.role,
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
      user: { id: user._id, username: user.username },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * 🔐 Логин
 */
router.post("/login", validateUser, async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.getByUsername(username);
    if (!user) {
      return res.status(401).send("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).send("Invalid credentials");
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      path: "/",
    });

    res.send("Logged in successfully");
  } catch (error) {
    next(error);
  }
});

/**
 * 🚪 Logout
 */
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.send("Logged out");
});

module.exports = router;
