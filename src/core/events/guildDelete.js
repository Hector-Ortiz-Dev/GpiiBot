const config = require("../../../config.json");

module.exports = {
  name: "guildDelete",
  execute(guild, client) {
    console.log(`Me sacaron del servidor: ${guild.name} (id: ${guild.id})`);
    client.user.setActivity(`[GpiiBot ${config.bot_version}]`);
  },
};
