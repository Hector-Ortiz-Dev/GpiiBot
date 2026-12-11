const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");
const GuildConfig = require("../../../shared/models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("exterminio")
    .setDescription("GpiiBot extermina una cantidad masiva de mensajes.")
    // Opcion para ingresar un numero de mensajes a eliminar
    .addIntegerOption((option) =>
      option
        .setName("cantidad")
        .setDescription("Cantidad de mensajes a eliminar.")
        .setRequired(true)
    ),

  async execute(interaction) {
    try {
      // Si el usuario no es admin o no tiene permisos
      if (!interaction.member.permissions.has("ADMINISTRATOR")) {
        interaction.reply({
          content: "No tienes permisos para exterminar mensajes.",
          ephemeral: true,
        });
        return;
      }

      // >> Logs
      // Cantidad de mensajes a eliminar
      console.log("Cantidad: " + interaction.options.getInteger("cantidad"));
      // Usuario que ejecuta el comando
      console.log("Usuario: " + interaction.user.username);
      // Canal donde se ejecuta el comando
      console.log("Canal: " + interaction.channel.name);

      // >> Variables
      // Variables de cantidad de mensajes
      const cantidad = interaction.options.getInteger("cantidad");

      // >> Validaciones
      // Validacion de limite de mensajes
      if (cantidad > 100) {
        interaction.reply({
          content:
            "La magia de GpiiBot no puede exterminar más de 100 mensajes.",
          ephemeral: true,
        });
        return;
      }

      // Validacion de minimo de mensajes
      if (cantidad < 1) {
        interaction.reply({
          content: "Necesitas al menos enfocar tu ataque en 1 mensaje.",
          ephemeral: true,
        });
        return;
      }

      // >> Embeds
      // Embed de mensajes eliminados
      const Embed = new EmbedBuilder()
        .setColor("#ff0000")
        .setTitle(`¡GpiiBot ha exterminado una cantidad masiva de mensajes!`)
        .setDescription(`Un total de ${cantidad} mensajes han sido eliminados.`)
        .addFields(
          {
            name: "Canal",
            value: interaction.channel.name,
          },
          {
            name: "Usuario",
            value: interaction.user.username,
          }
        )
        .setTimestamp()
        .setFooter({
          text: `Comando ejecutado por ${interaction.user.username}`,
          iconURL: interaction.user.displayAvatarURL(),
        });

        const ephemeralEmbed = new EmbedBuilder()
        .setColor("#ff0000")
        .setTitle(`¡GpiiBot ha exterminado una cantidad masiva de mensajes!`)
        .setDescription(`Un total de ${cantidad} mensajes han sido eliminados.`)

      // >> Acciones
      // Busca los mensajes a eliminar
      const messages = await interaction.channel.messages.fetch({
        limit: cantidad, //Da error si es 0
      });

      // Elimina los mensajes encontrados
      interaction.channel.bulkDelete(
        messages.filter((msg) => !msg.pinned).map((msg) => msg)
      );

      // >> Respuestas
      // Respuesta de mensajes eliminados
      interaction.reply({
        embeds: [ephemeralEmbed],
        ephemeral: true,
      });

      // >> Logs
      // Log de mensajes eliminados
      const config = await GuildConfig.findOne({ guildId: interaction.guild.id });
      if (config && config.logChannelId) {
        const logsChannel = await interaction.guild.channels.fetch(
          config.logChannelId
        );
        logsChannel.send({
          embeds: [Embed],
        });
      } else {
        interaction.followUp({ content: 'El canal de registros no está configurado. Use el comando `/set-logs` para configurarlo.', ephemeral: true });
      }
    } catch (error) {
      console.error(error);
      interaction.reply({
        content: "Ocurrió un error al intentar exterminar los mensajes.",
        ephemeral: true,
      });
    }
  },
};
