const {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  Embed,
  EmbedBuilder,
} = require("discord.js");

// Informacion y menu de la ubicacion actual del jugador y opciones de accion para navegar o seleccionar una accion.

module.exports = {
  data: new SlashCommandBuilder()
    .setName("nav_test")
    .setDescription("Menu de navegación de prueba."),
  async execute(interaction) {
    const buttons = new ActionRowBuilder().addComponents(
      new ButtonBuilder({
        style: 2,
        emoji: "⬆️",
        label: "Norte",
        disabled: false,
        custom_id: "norte",
      }),
      new ButtonBuilder({
        style: 2,
        emoji: "⬇️",
        label: "Sur",
        disabled: false,
        custom_id: "sur",
      }),
      new ButtonBuilder({
        style: 2,
        emoji: "⬅️",
        label: "Este",
        disabled: true,
        custom_id: "este",
      }),
      new ButtonBuilder({
        style: 2,
        emoji: "➡️",
        label: "Oeste",
        disabled: true,
        custom_id: "oeste",
      }),
      new ButtonBuilder({
        style: 2,
        emoji: "💤",
        label: "Descansar",
        custom_id: "descansar",
      })
    );

    const embed = new EmbedBuilder()
      .setColor("#65bc61")
      .setTitle("Ubicación actual")
      .setDescription("Estás en el bosque.")
      .setImage(
        "https://cdn.discordapp.com/attachments/1273424234366107680/1273425180227796992/AdobeStock_761068646_Preview.jpeg?ex=66be911e&is=66bd3f9e&hm=2fe58f9cd2536d8fd76dd5e8ae49e2aaa494e0a919afe21eb4d788f87c0b5107&"
      )
      .addFields(
        {
          name: "Norte",
          value: "Bosque",
          inline: true,
        },
        {
          name: "Sur",
          value: "Bosque",
          inline: true,
        },
        {
          name: "Este",
          value: "Bosque",
          inline: true,
        },
        {
          name: "Oeste",
          value: "Bosque",
          inline: true,
        }
      );

    interaction.reply({
      embeds: [embed],
      components: [buttons],
    });
  },
};
