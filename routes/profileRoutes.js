const express = require("express");
const router = express.Router();
const jwtAuth = require("../middlewares/jwtAuth");

router.get("/", jwtAuth, (req, res) => {
  res.send(`Hello ${req.user.username}, this is protected route`);
});

module.exports = router;
