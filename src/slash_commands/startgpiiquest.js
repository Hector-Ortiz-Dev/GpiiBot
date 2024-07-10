const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

const createUser = require("../Schemas/userSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("startgpiiquest")
    .setDescription("Crea tu cuenta para comenzar a jugar Gpii Quest."),
  async execute(interaction) {

    // Embeds
    const embed = new EmbedBuilder()
      .setTitle("Gpii Quest - Cuenta creada")
      .setDescription(`Se ha registrado tu cuenta en Gpii Quest.`)
      .setColor("#00ff00")
      .setTimestamp()
      .setFooter({
        text: "Cuenta creada con éxito.",
        iconURL: interaction.user.displayAvatarURL(),
      });

    const errorEmbed = new EmbedBuilder()
      .setTitle("Gpii Quest - Cuenta encontrada")
      .setDescription(`Tu cuenta ya existe, puedes seguir jugando.`)
      .setColor("#ff0000")
      .setTimestamp()
      .setFooter({
        text: "Cuenta ya creada.",
        iconURL: interaction.user.displayAvatarURL(),
      });

    createUser
      .findOne({
        // Find the user in the database
        id_guild: interaction.guild.id,
        id_user: interaction.user.id,
      })
      .then((data) => {
        // If the user is not found, create it
        console.log(data);
        if (!data) {
          console.log("// Registrando usuario en la base de datos.");
          createUser.create({
            id_guild: interaction.guild.id,
            id_user: interaction.user.id,
          });

          interaction.reply({
            embeds: [embed],
          });
        } else {
          // If the user is found, send an error message
          interaction.reply({
            embeds: [errorEmbed],
          });
          console.log(data);
        }
      });
  },
};
