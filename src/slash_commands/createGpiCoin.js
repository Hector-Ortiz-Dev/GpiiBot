const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

const createUser = require("../Schemas/userSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName(`Crear GpiCoin Wallet`)
    .setDescription("Crea tu billetera para guardar tus GpiCoins."),
  async execute(interaction) {
    try {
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

            const embed = new EmbedBuilder()
              .setTitle("GpiCoin Wallet")
              .setDescription(
                `Se ha registrado tu billetera en la base de datos.`
              )
              .setColor("#00ff00")
              .setTimestamp()
              .setFooter({
                text: "Billetera creada",
                iconURL: interaction.user.displayAvatarURL(),
              });

            interaction.reply({
              embeds: [embed],
            });
          } else {
            interaction.reply(
              "Ya tienes tu billetera, no hace falta crear otra."
            );
            console.log(data);
          }
        });
    } catch (error) {
      interaction.reply(
        "Error al ejecutar el comando slash //Crear GpiCoin Wallet//" +
          error.message
      );
      console.log(error);
    }
  },
};
