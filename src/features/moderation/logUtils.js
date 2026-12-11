const GuildConfig = require("../../shared/models/GuildConfig");

const channelTypes = {
  0: "Texto",
  2: "Voz",
  4: "Categoría",
  5: "Anuncios",
  10: "Hilo de noticias",
  11: "Hilo público",
  12: "Hilo privado",
  13: "Stage",
  15: "Foro",
};

async function getLogChannel(guild) {
  if (!guild) return null;
  const config = await GuildConfig.findOne({ guildId: guild.id });
  if (!config || !config.logChannelId) return null;
  return guild.channels.cache.get(config.logChannelId);
}

module.exports = { getLogChannel, channelTypes };
