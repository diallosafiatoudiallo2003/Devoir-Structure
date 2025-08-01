const mongoose = require('mongoose');
async function connexion() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connexion réussie à MongoDB : diallo');
  } catch (error) {
    console.error('❌ Échec de connexion à MongoDB :', error.message);
    process.exit(1); // Arrêter le processus en cas d'échec de connexion
  }
}
module.exports = connexion;


    
 