const express = require("express");
const router = express.Router();

const controller = require("../controllers/userController");
const jwtAuth = require("../middlewares/jwtAuth");
const validateUser = require("../middlewares/validateUser");

// 🔐 Все маршруты /users защищены JWT

router.get("/", jwtAuth, controller.getAll);
router.get("/:userId", jwtAuth, controller.getById);
router.post("/", jwtAuth, validateUser, controller.create);
router.put("/:userId", jwtAuth, validateUser, controller.update);
router.delete("/:userId", jwtAuth, controller.remove);

module.exports = router;
