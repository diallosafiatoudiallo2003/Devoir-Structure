// backend/app.js
const express = require("express");
const routeUser = require("./routes/route.user");
const gestionError = require("./middlewares/error");   // ✅ "middlewares" au pluriel
const gestionLogger = require("./middlewares/logger"); // ✅ idem

const app = express();

// Middleware JSON
app.use(express.json());

// Middleware logger
app.use(gestionLogger);

// Routes utilisateurs
app.use("/users", routeUser);

// Middleware 404 (route introuvable)
// app.use((req, res) => {
//   res.status(404).json({ success: false, message: "Route non trouvée" });
// });

// Middleware gestion des erreurs
app.use(gestionError);

module.exports = app;
