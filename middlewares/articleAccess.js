module.exports = function articleAccess(req, res, next) {
  // req.user устанавливается в jwtAuth
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).send("Forbidden. Admin access required.");
  }

  next();
};
