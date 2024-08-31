const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

const createUser = require("../Schemas/playerSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("registercelestialh")
    .setDescription("Crea tu cuenta para comenzar a jugar Celestial Hatchling.")
    // Opcion para ingresar el nombre del jugador tipo string
    .addStringOption((option) =>
      option
        .setName("player_name")
        .setDescription("Ingresa tu nombre de jugador.")
        .setRequired(true)
    ),

  async execute(interaction) {

    // >> Variables
    // Variable con la informacion del jugador
    let player = {
      name: interaction.options.getString("player_name"),
      stats: {
        level: 1,
        xp: 0,
        max_xp: 100,
        health: 100,
        max_health: 100,
        mana: 100,
        max_mana: 100,
        attack: 10,
        defense: 10,
        speed: 10,
        luck: 10,
        gpii_coins: 0,
        kills: 0,
        deaths: 0,
      },
      status: "idle",
    };

    // >> Embeds
    // Embed cuando el jugador ha sido generado
    const generatePlayerEmbed = new EmbedBuilder()
      .setColor("#0099ff")
      .setTitle(`${player.name}`)
      .setDescription(`¡Bienvenido a Gpii Quest!`)
      .setThumbnail(interaction.user.displayAvatarURL())
      .addFields(
        { name: "Nivel", value: `${player.stats.level}`, inline: true },
        { name: "Experiencia", value: `${player.stats.xp}`, inline: true },
        { name: "Salud", value: `${player.stats.health}`, inline: true },
        { name: "Mana", value: `${player.stats.mana}`, inline: true },
        { name: "Ataque", value: `${player.stats.attack}`, inline: true },
        { name: "Defensa", value: `${player.stats.defense}`, inline: true },
        { name: "Velocidad", value: `${player.stats.speed}`, inline: true },
        { name: "Suerte", value: `${player.stats.luck}`, inline: true },
        { name: "Gpii Coins", value: `${player.stats.gpii_coins}`, inline: true },
        { name: "Asesinatos", value: `${player.stats.kills}`, inline: true },
        { name: "Muertes", value: `${player.stats.deaths}`, inline: true }
      )
      .setTimestamp()
      .setFooter({
        text: "¡A jugar!",
        iconURL: interaction.user.displayAvatarURL(),
      });

    // Funcion para crear un jugador en la base de datos
    createUser
      .findOne({
        // Encuentra al jugador por su discordId
        discordId: interaction.user.id,
      })
      .then((data) => {
        console.log("Data: " + data);
        // Si el jugador no existe, lo crea
        if (!data) {
          console.log("// Registrando nuevo jugador en la base de datos.");

          // Constante con el nombre de usuario ingresado
          const playerNameOption = interaction.options.getString("player_name");

          // Creando jugador en la base de datos
          createUser.create({
            discordId: interaction.user.id,
            name: playerNameOption
          });
          
          // Muestra el Embed del nuevo jugador
          interaction.reply({
            embeds: [generatePlayerEmbed],
          });
        } else {
          // Si el jugador existe
          console.log("// Jugador encontrado en la base de datos");

          // Obtiene informacion de la base de datos
          const playerData = data;
          console.log("Player data:");
          console.log(playerData);

          // Embed con info del jugador cuando ya se encontraba registrado
          const findedPlayerEmbed = new EmbedBuilder()
          .setColor("#0099ff")
          .setTitle(`${playerData.name}`)
          .setDescription(`¡Bienvenido de vuelta a Gpii Quest!`)
          .setThumbnail(interaction.user.displayAvatarURL())
          .addFields(
            { name: "Nivel", value: `${playerData.stats.level}`, inline: true },
            { name: "Experiencia", value: `${playerData.stats.xp}`, inline: true },
            { name: "Salud", value: `${playerData.stats.health}`, inline: true },
            { name: "Mana", value: `${playerData.stats.mana}`, inline: true },
            { name: "Ataque", value: `${playerData.stats.attack}`, inline: true },
            { name: "Defensa", value: `${playerData.stats.defense}`, inline: true },
            { name: "Velocidad", value: `${playerData.stats.speed}`, inline: true },
            { name: "Suerte", value: `${playerData.stats.luck}`, inline: true },
            { name: "Gpii Coins", value: `${playerData.stats.gpii_coins}`, inline: true },
            { name: "Asesinatos", value: `${playerData.stats.kills}`, inline: true },
            { name: "Muertes", value: `${playerData.stats.deaths}`, inline: true }
          )
          .setTimestamp()
          .setFooter({
            text: "¡A jugar!",
            iconURL: interaction.user.displayAvatarURL(),
          });

          // Muestra el Embed con la informacion del jugador encontrado
          interaction.reply({
            embeds: [findedPlayerEmbed],
          });
        }
      });
  },
};
