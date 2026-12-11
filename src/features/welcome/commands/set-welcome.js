const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
} = require("discord.js");
const GuildConfig = require("../../../shared/models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("set-welcome")
    .setDescription(
      "Establece el canal para los mensajes de bienvenida y despedida."
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption((option) =>
      option
        .setName("canal")
        .setDescription("El canal de texto para enviar los mensajes.")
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

      config.welcomeChannelId = channel.id;
      await config.save();

      await interaction.editReply(
        `¡Hmph! Supongo que este canal servirá. De ahora en adelante, me encargaré de dar la bienvenida a los nuevos mortales en ${channel}. ¡Más les vale que sea entretenido!`
      );
    } catch (error) {
      console.error(error);
      await interaction.editReply(
        "¡Ugh! Algo salió mal y no pude guardar la configuración. ¡Qué problemáticos son estos sistemas terrenales! Inténtalo de nuevo."
      );
    }
  },
};
