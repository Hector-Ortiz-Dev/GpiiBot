const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "roleDelete",
  async execute(role) {
    console.log("//////////  Rol eliminado  //////////");

    try {
      const aChannel = await getLogChannel(role.guild);
      if (!aChannel) return;

      const auditLogs = await role.guild.fetchAuditLogs({
        type: AuditLogEvent.RoleDelete,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setTitle("Rol eliminado")
        .setColor("Red")
        .setImage(assets.images.roleDeleteImage)
        .setThumbnail(assets.images.roleDeleteThumbnail)
        .addFields(
          { name: "Nombre del Rol", value: `\`${role.name}\``, inline: true },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          text: `${executor.username} eliminó un rol`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "roleDelete":', error);
    }
  },
};
