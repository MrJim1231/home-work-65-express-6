const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/", async (req, res, next) => {
  try {
    const users = await User.getAll();

    res.render("users", {
      title: "Список пользователей",
      users,
      theme: req.cookies.theme || "light",
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:userId", async (req, res, next) => {
  try {
    const user = await User.getById(req.params.userId);

    if (!user) return res.status(404).send("User not found");

    res.render("user", {
      title: `Пользователь #${user._id}`,
      user,
      theme: req.cookies.theme || "light",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
