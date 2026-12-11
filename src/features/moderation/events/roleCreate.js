const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "roleCreate",
  async execute(role) {
    console.log("//////////  Rol creado  //////////");

    try {
      const aChannel = await getLogChannel(role.guild);
      if (!aChannel) return;

      const auditLogs = await role.guild.fetchAuditLogs({
        type: AuditLogEvent.RoleCreate,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setTitle("Rol creado")
        .setColor("Green")
        .setImage(assets.images.roleCreateImage)
        .setThumbnail(assets.images.roleCreateThumbnail)
        .addFields(
          { name: "Rol", value: `<@&${role.id}>`, inline: true },
          { name: "Creado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          text: `${executor.username} creó un rol`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "roleCreate":', error);
    }
  },
};
