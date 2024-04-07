const { EmbedBuilder } = require("discord.js");
const color = require("../../colors.json");

console.log(color);

module.exports = async (message, client) => {
  try {
    const user = message.mentions.users.first() || message.author;
    const images = [
      "https://media.tenor.com/Gi6xD6O7QcwAAAAi/genshin-impact-lick.gif",
      "https://media1.tenor.com/m/lnf8yDfui1QAAAAC/lumine-lick.gif",
      "https://media1.tenor.com/m/tGBLLtBctJUAAAAd/lick.gif",
      "https://media.tenor.com/M8x5j8jGZhoAAAAi/lick.gif",
      "https://media.tenor.com/arpzfIAopPoAAAAi/%E6%97%A9%E4%B8%8A%E5%A5%BD-%E4%B8%AD%E7%A7%8B%E8%8A%82.gif",
      "https://media.tenor.com/OhORIrqmOq4AAAAi/lumine-genshin-impact.gif",
      "https://safebooru.org//images/462/3bda0e6ca990d305ab354130f00788bd3b6c1c6d.png",
      "https://safebooru.org//images/120/ff85801be099c3d28e4e717c460537a5fcae50eb.jpg?119970",
      "https://safebooru.org//images/181/54ab2787453514d8253441c11b616f86e5afe9df.jpg?181041",
      "https://safebooru.org//images/3073/42d6b70c63a151a44cdf4d324edbc6c6c7c50720.png"
    ];
    const image = images[Math.floor(Math.random() * images.length)];

    const embed = new EmbedBuilder()
      .setTitle("Gpii a chuparla")
      .setDescription(user.username + " se fue a chuparla")
      .setColor(color.main)
      .setImage(image)
      .setTimestamp(Date.now())
      .setFooter({
        text: user.username + " la chupó",
        iconURL: message.author.displayAvatarURL(),
      });

    message.channel.send({
      embeds: [embed],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >gpiachuparla<\n" + error.message
    );
    console.log(error);
  }
};
