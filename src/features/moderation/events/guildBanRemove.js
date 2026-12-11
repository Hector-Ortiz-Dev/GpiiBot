const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "guildBanRemove",
  async execute(ban) {
    console.log("//////////  Miembro desbaneado  //////////");

    try {
      const aChannel = await getLogChannel(ban.guild);
      if (!aChannel) return;

      const auditLogs = await ban.guild.fetchAuditLogs({
        type: AuditLogEvent.MemberBanRemove,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log || log.target.id !== ban.user.id) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setColor("Yellow")
        .setTitle("Usuario desbaneado")
        .setThumbnail(assets.images.guildBanRemoveThumbnail)
        .setImage(assets.images.guildBanRemoveImage)
        .addFields(
          { name: "Miembro", value: `${ban.user.tag} (<@${ban.user.id}>)` },
          { name: "Desbaneado por", value: `<@${executor.id}>` }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} desbaneó a ${ban.user.username}`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "guildBanRemove":', error);
    }
  },
};
