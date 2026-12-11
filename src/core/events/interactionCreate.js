module.exports = {
  name: "interactionCreate",
  async execute(interaction, client) {
    try {
      console.log("//// INTERACCION //////");

      if (interaction.isChatInputCommand()) {
        const { commandName } = interaction;
        console.log("commandName: " + commandName);

        const command = client.commands.get(commandName);
        if (!command) {
          console.warn(`No se encontró el slash command: ${commandName}`);
          return;
        }

        await command.execute(interaction, client);
      } else if (interaction.customId) {
        const { customId } = interaction;
        console.log("customId: " + customId);

        const handler = client.interactions.get(customId);
        if (!handler) {
          console.warn(`No se encontró la interacción: ${customId}`);
          return;
        }

        await handler(interaction, client);
      }
    } catch (error) {
      console.error("Error al procesar interacción:", error);
    }
  },
};
