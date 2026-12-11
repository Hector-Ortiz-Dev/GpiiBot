const mongoose = require("mongoose");

async function connectDatabase(mongodbURL) {
  if (!mongodbURL) {
    console.warn(
      "MONGODB_URL no está definida. El bot continuará sin conexión a la base de datos."
    );
    return false;
  }

  try {
    await mongoose.connect(mongodbURL);
    if (mongoose.connection.readyState === 1) {
      console.log("GpiiBot conectado a la base de datos.");
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error al conectar GpiiBot a la base de datos:", error);
    return false;
  }
}

module.exports = { connectDatabase };
