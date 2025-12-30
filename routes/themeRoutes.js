const express = require("express");
const router = express.Router();

// /theme/dark или /theme/light
router.get("/:theme", (req, res) => {
  const { theme } = req.params;

  res.cookie("theme", theme, {
    maxAge: 1000 * 60 * 60 * 24 * 30, // 30 дней
  });

  res.send(`Theme set to ${theme}`);
});

module.exports = router;
