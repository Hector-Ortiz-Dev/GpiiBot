const GuildConfig = require("../../../shared/models/GuildConfig");
const welcomeCanvas = require("../welcomeCanvas");

module.exports = {
  name: "guildMemberRemove",
  async execute(member) {
    if (member.user.bot) return;

    try {
      const config = await GuildConfig.findOne({ guildId: member.guild.id });
      if (!config || !config.welcomeChannelId) return;

      const channel = member.guild.channels.cache.get(config.welcomeChannelId);
      if (!channel) return;

      console.log(`${member.user.username} ha dejado ${member.guild.name}`);
      const attachment = await welcomeCanvas.createLeaveImage(member);
      await channel.send({
        content: `${member.user.username} se ha perdido en el abismo y desapareció del servidor.`,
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
          "Error al generar la imagen de despedida:\n" + error.message
        );
      }
      console.log(error);
    }
  },
};
