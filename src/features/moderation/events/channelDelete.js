const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel, channelTypes } = require("../logUtils");

module.exports = {
  name: "channelDelete",
  async execute(channel) {
    console.log("//////////  Canal eliminado  //////////");

    try {
      const aChannel = await getLogChannel(channel.guild);
      if (!aChannel) return;

      const auditLogs = await channel.guild.fetchAuditLogs({
        type: AuditLogEvent.ChannelDelete,
        limit: 5,
      });

      const log = auditLogs.entries.find(
        (l) =>
          l.target.id === channel.id && Date.now() - l.createdTimestamp < 5000
      );
      if (!log) return;

      const { executor } = log;
      const type = channelTypes[channel.type] || "Desconocido";

      const embed = new EmbedBuilder()
        .setColor("Red")
        .setTitle("Canal eliminado")
        .setThumbnail(assets.images.channelDeleteThumbnail)
        .setImage(assets.images.channelDeleteImage)
        .addFields(
          { name: "Nombre del canal", value: `\`${channel.name}\`` },
          { name: "Tipo de canal", value: type, inline: true },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} eliminó un canal`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "channelDelete":', error);
    }
  },
};
