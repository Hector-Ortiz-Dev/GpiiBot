const { EmbedBuilder, AuditLogEvent } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "messageDelete",
  async execute(message) {
    if (!message.author || message.author.bot) return;

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes borrados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje eliminado  //////////");

    try {
      const fetchedLogs = await message.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.MessageDelete,
      });

      const deletionLog = fetchedLogs.entries.first();

      let executor = message.author;
      if (deletionLog) {
        const { target, createdTimestamp } = deletionLog;
        if (
          target.id === message.author.id &&
          Date.now() - createdTimestamp < 5000
        ) {
          executor = deletionLog.executor;
        }
      }

      const textContent = message.content;
      const attachments = message.attachments;

      if (!textContent && attachments.size === 0) return;

      const embed = new EmbedBuilder()
        .setTitle("Mensaje eliminado")
        .setColor("Red")
        .setThumbnail(assets.images.messageDeleteThumbnail)
        .addFields(
          {
            name: "Autor del mensaje",
            value: `<@${message.author.id}>`,
            inline: true,
          },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true },
          {
            name: "Canal del mensaje",
            value: `${message.channel}`,
            inline: false,
          }
        )
        .setFooter({
          text: `Mensaje eliminado por ${executor.username}`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      if (textContent) {
        embed.addFields({
          name: "Contenido del mensaje",
          value: `\`\`\`${textContent}\`\`\``,
          inline: false,
        });
      }

      if (attachments.size > 0) {
        const firstAttachment = attachments.first();
        if (firstAttachment.contentType?.startsWith("image/")) {
          embed.setImage(firstAttachment.proxyURL);
        }

        embed.addFields({
          name: "Archivos adjuntos",
          value: attachments.map((a) => `${a.name}`).join("\n"),
        });
      }

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "messageDelete":', error);
    }
  },
};
