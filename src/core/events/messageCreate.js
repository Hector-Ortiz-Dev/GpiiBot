const config = require("../../../config.json");

module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    if (message.author.bot) return;
    if (!message.content.toLowerCase().startsWith(config.prefix)) return;

    console.log("Mensaje detectado");
    const commandName = message.content
      .toLowerCase()
      .slice(config.prefix.length)
      .split(" ")[0];
    console.log("//////////  " + commandName + "  //////////");

    const executeCommand = client.prefixCommands.get(commandName);
    if (!executeCommand) {
      console.log("No se pudo encontrar el comando: " + commandName);
      return;
    }

    try {
      await executeCommand(message, client);
    } catch (error) {
      console.error("Error al ejecutar el comando " + commandName + ":", error);
    }
  },
};
