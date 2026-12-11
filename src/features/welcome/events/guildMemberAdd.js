const GuildConfig = require("../../../shared/models/GuildConfig");
const welcomeCanvas = require("../welcomeCanvas");

module.exports = {
  name: "guildMemberAdd",
  async execute(member) {
    if (member.user.bot) return;

    try {
      const config = await GuildConfig.findOne({ guildId: member.guild.id });
      if (!config || !config.welcomeChannelId) return;

      const channel = member.guild.channels.cache.get(config.welcomeChannelId);
      if (!channel) return;

      console.log(`${member.user.username} se ha unido a ${member.guild.name}`);
      const attachment = await welcomeCanvas.createWelcomeImage(member);
      await channel.send({
        content: `<@${member.id}> se ha unido al servidor!`,
        files: [attachment],
      });
    } catch (error) {
      const errorConfig = await GuildConfig.findOne({
        guildId: member.guild.id,
      });
      const channellog = errorConfig
        ? member.guild.channels.cache.get(errorConfig.logChannelId)
        : null;
      if (channellog) {
        channellog.send(
          "Error al generar la imagen de bienvenida:\n" + error.message
        );
      }
      console.log(error);
    }
  },
};
