const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
} = require("discord.js");
const GuildConfig = require("../../../shared/models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("set-logs")
    .setDescription("Establece el canal para los registros de moderación.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption((option) =>
      option
        .setName("canal")
        .setDescription("El canal de texto para enviar los registros.")
        .setRequired(true)
        .addChannelTypes(ChannelType.GuildText)
    ),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    const channel = interaction.options.getChannel("canal");

    try {
      let config = await GuildConfig.findOne({ guildId: interaction.guild.id });

      if (!config) {
        config = new GuildConfig({ guildId: interaction.guild.id });
      }

      config.logChannelId = channel.id;
      await config.save();

      await interaction.editReply(
        `¡Listo! El canal de registros de moderación ahora es ${channel}.`
      );
    } catch (error) {
      console.error(error);
      await interaction.editReply(
        "Ocurrió un error al guardar la configuración."
      );
    }
  },
};
