const error = require("../middlewares/error");
const User = require("../models/models.user");

// Créer un utilisateur
exports.ajouter = async (req, res, next) => {
  const { nom, email, age } = req.body;
  if (!nom || !email || !age) {
    return res.status(400).json({ message: "Remplissez tous les champs" });
  }
  try {
    const user = new User({ nom, email, age });
    await user.save();
    res.status(201).json({ message: "Utilisateur créé avec succès", data: user });
  } catch (error) {
    next(error);
  }
};

// Afficher tous les utilisateurs
exports.afficher = async (req, res, next) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// Modifier un utilisateur
exports.modifier = async (req, res, next) => {
  const id = req.params.id;
  const { nom, email, age } = req.body;
  try {
    const user = await User.findByIdAndUpdate(id, { nom, email, age }, { new: true });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json({ message: "Modification effectuée avec succès", data: user });
  } catch (error) {
    next(error);
  }
};

// Supprimer un utilisateur
exports.supprimer = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json({ message: "Utilisateur supprimé avec succès", data: user });
  } catch (error) {
    next(error);
  }
};
