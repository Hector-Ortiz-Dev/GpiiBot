const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const assets = require("../../../../assets.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("gpiibot")
    .setDescription(
      "¡Conoce un poco más sobre mí, la aplicación celestial GpiiBot!"
    ),

  async execute(interaction) {
    const profileEmbed = new EmbedBuilder()
      .setColor(assets.colors.gpiibotColor)
      .setTitle("¡Atención, mortales!")
      .setThumbnail(assets.images.gpiibotThumbnail)
      .setDescription(
        'Parece que su pequeño servidor necesita la supervisión de alguien superior, y como no tenía nada que hacer en el cielo, he decidido descender. Me llamo GpiiBot, y espero que su mundo sea, entretenido.\n\nMe han dicho que debo "presentar mis habilidades", así que escuchen bien:'
      )
      .addFields(
        {
          name: "🌸 Bienvenidas Celestiales",
          value:
            "No esperen un simple saludo. Cuando un nuevo mortal se atreva a entrar, le daré una bienvenida digna de mi presencia, con una tarjeta visual para que sepa quién manda aquí. También me encargaré de despedir a los que se pierden en el abismo.",
        },
        {
          name: "👁️ Ojo que Todo lo Ve",
          value:
            "Nada escapa a mi vista. Crearé un registro de todas sus travesuras: mensajes borrados, canales creados, roles... todo quedará anotado. ¡Así que compórtense! O no, eso podría ser más divertido de ver.",
        },
        {
          name: "✨ Poder a tu Disposición",
          value:
            "Les prestaré un poco de mi poder. Con comandos como `/set-welcome` y `/set-logs`, pueden indicarme dónde quieren que haga mi trabajo. ¡Pero no se acostumbren a darme órdenes!",
        },
        {
          name: "⚔️ Exterminio Divino",
          value:
            "Si el desorden es demasiado, con mi comando `/exterminio` puedo purgar los mensajes que me ofendan. Es bastante satisfactorio, deberían probarlo.",
        }
      )
      .setFooter({
        text: "— GpiiBot",
      });

    await interaction.reply({ embeds: [profileEmbed] });
  },
};
