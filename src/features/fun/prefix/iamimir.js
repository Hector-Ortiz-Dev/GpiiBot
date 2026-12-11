const { EmbedBuilder } = require("discord.js");
const assets = require("../../../../assets.json");

module.exports = async (message, client) => {
  try {
    const user = message.mentions.users.first() || message.author;
    const images = [
      "https://safebooru.org//images/2100/f701e71c8a014789722c0b3398437f0364164615.jpg?2190232",
      "https://safebooru.org//images/2204/d31e3a1355fb16a38c989be9439b5b0883a65055.jpg?2297245",
      "https://safebooru.org//images/1356/1b0a2f9c03a0752f41bc429fd8611bcaba2d2d03.png?1409286",
      "https://safebooru.org//images/1413/cd984c9cb8a8718c03f55c126bfda5c5772a1509.jpg",
      "https://safebooru.org//images/1012/df8c779176898064b7b50f109f78ef84fb1e04a4.png?1018018",
      "https://safebooru.org//images/934/689c8f6a42f12a8a2ec413cbc9bf30c0be0c07b9.png",
      "https://safebooru.org//images/212/08fe48ffbf3bab6f86eb17a2e3ad4e95fbfd7bc9.jpg?211790",
      "https://safebooru.org//images/138/052e761ea704b655eedd0c1ddbbe56846110135e.jpg?137404",
      "https://safebooru.org//images/179/0b6fd574f88383dd7d68a3b850229226dc85eb3f.jpg?179171",
      "https://safebooru.org//images/2451/3dd90335378de1755127646adf4ea5d2ffb5264a.jpg?2552995",
      "https://lh3.googleusercontent.com/pw/AP1GczNEdmb9AZy6Dwpn7gYm10gBMJ7d7oSB6xRdJLVU83d-mr3jX_dolOQRJAS4bfz0PjORN0Dd5Nggf8fKmVeWRij6cr7m6ySKRFNBCq89PwQbvR9nxjtb88j2qYpV-hA7JfrxVnk20wCHV1tfXAvppWfL=w862-h862-s-no-gm?authuser=0",
      "https://safebooru.org//images/2844/42f02f6ba72b497e4e3e0d563e36baac73d7c4f5.jpg",
      "https://safebooru.org//images/990/7a2f720220b10b7c7f801cef887d018048f3d658.png?995451",
      "https://safebooru.org//images/1084/87703b596613add9213e0b6246758336ffaa1f54.jpg?1125120",
      "https://safebooru.org//images/574/dc1b39d25bb2c256c44d36142d7bc63dd7d1b919.jpg?576706",
      "https://safebooru.org//images/2436/14b21cda61c8c0b956a1205c877910b57ec004f7.png",
      "https://safebooru.org//images/2733/f17614dca2dbffdec9d0cdbc04aeccace7a78cff.gif?2846060",
      "https://safebooru.org//images/3422/d01817422329b3d61e0af1d07919732368f454fa.jpg",
      "https://lh3.googleusercontent.com/pw/AP1GczP_of33TOIzZNSz6aS4lE5dneLQ7woFWds0a0qnNccTVEgtYiTZL14XhQn1kCx6fQdtCvcviPaJfyBAj1Sikdcu1zlWQGytnXhci5xh8WDIyTRQZVIuz6JBbldC4Lj0z5ylAE4saGaGxrkRdzu9Yz5Fzg=w810-h737-s-no-gm?authuser=0",
    ];
    const image = images[Math.floor(Math.random() * images.length)];

    const embed = new EmbedBuilder()
      .setTitle("Gpii a mimir")
      .setDescription(`<@${user.id}>` + " se ha ido a mimir")
      .setColor(assets.colors.main)
      .setImage(image)
      .setTimestamp()
      .setFooter({
        text: user.username + " se fue a dormir",
        iconURL: message.author.displayAvatarURL(),
      });

    message.channel.send({
      embeds: [embed],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >gpiamimir<\n" + error.message
    );
    console.log(error);
  }
};
