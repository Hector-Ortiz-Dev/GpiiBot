const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "guildBanAdd",
  async execute(ban) {
    console.log("//////////  Miembro baneado  //////////");

    try {
      const aChannel = await getLogChannel(ban.guild);
      if (!aChannel) return;

      const auditLogs = await ban.guild.fetchAuditLogs({
        type: AuditLogEvent.MemberBanAdd,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log || log.target.id !== ban.user.id) return;

      const { executor, reason } = log;

      const embed = new EmbedBuilder()
        .setColor("Red")
        .setTitle("Miembro baneado")
        .setThumbnail(assets.images.guildBanAddThumbnail)
        .setImage(assets.images.guildBanAddImage)
        .addFields(
          { name: "Miembro", value: `${ban.user.tag} (<@${ban.user.id}>)` },
          { name: "Baneado por", value: `<@${executor.id}>` },
          { name: "Motivo", value: reason || "Sin motivo especificado." }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} baneó a ${ban.user.username}`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "guildBanAdd":', error);
    }
  },
};
