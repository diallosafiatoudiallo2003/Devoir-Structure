
const express = require("express");
const method = require("../controllers/user.controller"); // ✅ ici, on importe le contrôleur

const router = express.Router();

// Routes users
router.post("/", method.ajouter);
router.get("/", method.afficher);
router.put("/:id", method.modifier);
router.delete("/:id", method.supprimer);

module.exports = router;






