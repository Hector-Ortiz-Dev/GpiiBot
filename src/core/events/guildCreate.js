const config = require("../../../config.json");

module.exports = {
  name: "guildCreate",
  execute(guild, client) {
    console.log(
      `Me he unido al servidor: ${guild.name} (id: ${guild.id}). El servidor tiene ${guild.memberCount} miembros!`
    );
    client.user.setActivity(`[GpiiBot ${config.bot_version}]`);
  },
};
