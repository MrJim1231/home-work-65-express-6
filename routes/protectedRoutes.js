const express = require("express");
const ensureAuth = require("../middlewares/ensureAuth");

const router = express.Router();

router.get("/", ensureAuth, (req, res) => {
  res.send(`✅ Protected OK. Hello ${req.user.email}`);
});

module.exports = router;
