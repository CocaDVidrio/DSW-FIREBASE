const express = require("express");
const controller = require("../controllers/users.controller");
const apiKeyAuth = require("../utils/apiKeyAuth");

const router = express.Router();

// Ruta de registro (no requiere API Key)
router.post("/", controller.addUser);

// Rutas protegidas con API Key
router.use(apiKeyAuth);
router.get("/", controller.findAll);
router.get("/:id", controller.findById);
router.put("/:id", controller.updateUser);

module.exports = router;