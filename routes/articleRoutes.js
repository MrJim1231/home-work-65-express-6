const express = require("express");
const router = express.Router();

const controller = require("../controllers/articleController");
const jwtAuth = require("../middlewares/jwtAuth");
const articleAccess = require("../middlewares/articleAccess");

// 🔐 Все routes защищены JWT
// 🛡️ articleAccess — проверка прав (admin)

router.get("/", jwtAuth, controller.getAll);
router.get("/:articleId", jwtAuth, articleAccess, controller.getById);
router.post("/", jwtAuth, controller.create);
router.put("/:articleId", jwtAuth, articleAccess, controller.update);
router.delete("/:articleId", jwtAuth, articleAccess, controller.remove);

module.exports = router;
