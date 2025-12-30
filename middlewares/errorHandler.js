module.exports = function errorHandler(err, req, res, next) {
  console.error("❌ ERROR:", err.message || err);

  res.status(500).send("Internal server error");
};
