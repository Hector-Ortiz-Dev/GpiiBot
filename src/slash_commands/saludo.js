const {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("saludo")
    .setDescription("Saludo por parte del bot.")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Usuario al que saludar.")
        .setRequired(false)
    ),
  execute(interaction) {
    const buttons = new ActionRowBuilder().addComponents(
      new ButtonBuilder({
        style: 1,
        emoji: "😃",
        custom_id: "happy",
      }),
      new ButtonBuilder({
        style: 1,
        emoji: "😟",
        custom_id: "sad",
      })
    );

    const userOption = interaction.options.getUser("user");

    if (userOption) {
      return interaction.reply({
        content: `Buen día ${userOption.toString()}!, ¿Cómo estás?`,
        components: [buttons],
      });
    } else {
      return interaction.reply({
        content: `Buen día!, ¿Cómo estás?`,
        components: [buttons],
      });
    }
  },
};
