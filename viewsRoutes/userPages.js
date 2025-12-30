const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/", (req, res) => {
  const users = User.getAll();

  res.render("users", {
    title: "Список пользователей",
    users,
    theme: req.cookies.theme || "light", // 🔹 ДОБАВЛЕНО
  });
});

router.get("/:userId", (req, res) => {
  const user = User.getById(Number(req.params.userId));

  if (!user) return res.status(404).send("User not found");

  res.render("user", {
    title: `Пользователь #${user.id}`,
    user,
    theme: req.cookies.theme || "light", // 🔹 ДОБАВЛЕНО
  });
});

module.exports = router;
