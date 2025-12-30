const express = require("express");
const bcrypt = require("bcrypt");
const passport = require("../config/passport");
const User = require("../models/User");
const validateUser = require("../middlewares/validateUser");

const router = express.Router();

// Регистрация (email + password)
router.post("/register", validateUser, async (req, res, next) => {
  try {
    const { email, password, username } = req.body;

    const exists = await User.getByEmail(email);
    if (exists) {
      return res.status(409).send("User with this email already exists");
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      username,
      password: hashed,
      role: "user",
    });

    // авто-логин после регистрации (создаст сессию)
    req.login(user, (err) => {
      if (err) return res.status(500).send("Login after register failed");
      return res.status(201).json({
        message: "Registered and logged in (session)",
        user: { id: user._id, email: user.email, username: user.username },
      });
    });
  } catch (error) {
    next(error);
  }
});

// Логин (через passport-local)
router.post("/login", validateUser, (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user)
      return res.status(401).json({ message: info?.message || "Unauthorized" });

    req.login(user, (loginErr) => {
      if (loginErr) return next(loginErr);

      return res.json({
        message: "Logged in (session)",
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
        },
      });
    });
  })(req, res, next);
});

// Logout (удаляет сессию)
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.session.destroy(() => {
      res.clearCookie(process.env.SESSION_NAME || "sid");
      res.send("Logged out (session)");
    });
  });
});

module.exports = router;
