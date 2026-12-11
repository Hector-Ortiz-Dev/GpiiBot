const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel, channelTypes } = require("../logUtils");

module.exports = {
  name: "channelCreate",
  async execute(channel) {
    console.log("//////////  Canal creado  //////////");

    try {
      const aChannel = await getLogChannel(channel.guild);
      if (!aChannel) return;

      const auditLogs = await channel.guild.fetchAuditLogs({
        type: AuditLogEvent.ChannelCreate,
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
        .setColor("Green")
        .setTitle("Canal creado")
        .setThumbnail(assets.images.channelCreateThumbnail)
        .setImage(assets.images.channelCreateImage)
        .addFields(
          {
            name: "Nombre del canal",
            value: `${channel.name}  (<#${channel.id}>)`,
          },
          { name: "Tipo de canal", value: type, inline: true },
          { name: "Creado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} creó un canal`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error al ejecutar el evento "channelCreate"');
      console.log(error);
    }
  },
};
