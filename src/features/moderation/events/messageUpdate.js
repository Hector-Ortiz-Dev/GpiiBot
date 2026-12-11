const { EmbedBuilder } = require("discord.js");
const assets = require("../../../../assets.json");
const { getLogChannel } = require("../logUtils");

module.exports = {
  name: "messageUpdate",
  async execute(message, newMessage) {
    if (!message.author || message.author.bot) return;

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes editados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje editado  //////////");

    try {
      const oldContent = message.content;
      const newContent = newMessage.content;

      if (oldContent === newContent) return;
      if (!oldContent) return;

      const embed = new EmbedBuilder()
        .setTitle("Mensaje editado")
        .setColor("Yellow")
        .setURL(newMessage.url)
        .setThumbnail(assets.images.messageUpdateThumbnail)
        .setImage(assets.images.messageUpdateImage)
        .addFields(
          { name: "Autor", value: `<@${message.author.id}>` },
          { name: "Canal", value: `${message.channel}` },
          {
            name: "Mensaje antiguo",
            value: `\`\`\`${oldContent.slice(0, 1020)}\`\`\``,
          },
          {
            name: "Mensaje nuevo",
            value: `\`\`\`${newContent.slice(0, 1020)}\`\`\``,
          }
        )
        .setFooter({
          text: `${message.author.username} editó un mensaje`,
          iconURL: message.author.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "messageUpdate":', error);
    }
  },
};
