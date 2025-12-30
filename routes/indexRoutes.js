const express = require("express");
const router = express.Router();

const logger = require("../middlewares/logger");

// ТЗ: "/" — должен использовать логирование
router.get("/", logger, (req, res) => {
  res.render("index", {
    title: "Домашка Express",
    theme: req.cookies.theme || "light", // 🔹 ДОБАВЛЕНО
  });
});

module.exports = router;
