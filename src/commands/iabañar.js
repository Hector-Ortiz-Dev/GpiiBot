const { EmbedBuilder } = require("discord.js");
const color = require("../../colors.json");

console.log(color);

module.exports = async (message, client) => {
  try {
    const user = message.mentions.users.first() || message.author;
    const images = [
      "https://cdn.donmai.us/original/e4/41/__saigyouji_yuyuko_touhou_drawn_by_nori_tamago__e441b474b09f494d6f9455c0dec865af.jpg",
      "https://safebooru.org//images/2387/2efbf0ea01f65065921e2d7c90c4264847632274.jpg?2487476",
      "https://safebooru.org//images/2986/1133ceff976696385eb3494401898f54ae442e51.jpg",
      "https://safebooru.org//images/3749/be99f2fd6af11ec1f8993f6e6d8644c8a65740ff.jpg",
      "https://safebooru.org//images/613/40aacd20e02f8575cd25c293301ee1c3fd99c4cd.jpg?618302"
    ];
    const image = images[Math.floor(Math.random() * images.length)];

    const embed = new EmbedBuilder()
      .setTitle("Gpii a bañar")
      .setDescription(user.username + " se fue a bañar")
      .setColor(color.main)
      .setImage(image)
      .setTimestamp(Date.now())
      .setFooter({
        text: user.username + " se fue a bañar",
        iconURL: message.author.displayAvatarURL(),
      });

    message.channel.send({
      embeds: [embed],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >gpiabañar<\n" + error.message
    );
    console.log(error);
  }
};
