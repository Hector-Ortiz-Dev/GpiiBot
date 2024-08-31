const {
    SlashCommandBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    EmbedBuilder,
  } = require("discord.js");
  
  // Information and menu for a combat encounter with action buttons
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("battle_test")
      .setDescription("Menu de batalla de prueba."),
    async execute(interaction) {
    const player = { // Player information
        nombre: "MiinishBat",
        vida: 145,
        ataque: 10,
      };

      const enemigo = { // Enemy information
        nombre: "Slime",
        vida: 20,
        ataque: 5,
      };
  
      const buttons = new ActionRowBuilder().addComponents(
        new ButtonBuilder({
          style: 1, // Primary style for Attack
          label: "Atacar",
          custom_id: "atacar",
        }),
        new ButtonBuilder({
          style: 2, // Secondary style for Defend
          label: "Defender",
          custom_id: "defender",
        }),
        new ButtonBuilder({
          style: 2, // Secondary style for Items
          label: "Objetos",
          custom_id: "objetos",
          disabled: true, // Initially disabled
        }),
        new ButtonBuilder({
          style: 4, // Danger style for Flee
          label: "Huir",
          custom_id: "huir",
        })
      );
  
      const embed = new EmbedBuilder()
        .setColor("#FF0000") // Red for combat
        .setTitle("Combate")
        .setDescription(`Te enfrentas a un ${enemigo.nombre}!`)
        .setImage("https://cdn.discordapp.com/attachments/1275260096451969096/1275260124880961617/image_fx_.jpg?ex=66c53e0a&is=66c3ec8a&hm=f3c803ecc3da3ea723c3b5358b6e050f476dd280609b6816f62f6e7a9378b264&")
        .addFields(
          {
            name: "Tu vida",
            value: player.vida.toString(), // Replace with player's health
            inline: true,
          },
          {
            name: "Vida del enemigo",
            value: enemigo.vida.toString(), // Replace with enemy's health
            inline: true,
          }
        );
  
      interaction.reply({ embeds: [embed], components: [buttons] });
    },
  };