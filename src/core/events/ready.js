const config = require("../../../config.json");
const { connectDatabase } = require("../database");

module.exports = {
  name: "ready",
  once: true,
  async execute(client) {
    console.log(`::: ${config.bot_version} está en línea :::`);

    // Mensaje de actividad
    client.user.setActivity(`[GpiiBot ${config.bot_version}]`);

    await connectDatabase(process.env.MONGODB_URL);
  },
};
