
// index.js   
require("dotenv").config(); // Charger les variables d'environnement depuis le fichier .env                          
const express = require("express");
const connexion = require("./backend/config/db"); // Connexion à la base de données
const app = require("./backend/app"); // Application Express
const port = process.env.PORT || 5000;

// Connexion à MongoDB
connexion();

// Lancement du serveur
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur : http://localhost:${port}`);
});
 








