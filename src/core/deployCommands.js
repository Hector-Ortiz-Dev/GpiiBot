const { REST, Routes } = require("discord.js");

const DEFAULT_CLIENT_ID = "1129594807321370675";

async function deployCommands(commands, token) {
  const clientId = process.env.CLIENT_ID || DEFAULT_CLIENT_ID;
  const rest = new REST({ version: "10" }).setToken(token);

  try {
    console.log(
      "Comenzó la actualización de los comandos de la aplicación (/)."
    );

    await rest.put(Routes.applicationCommands(clientId), {
      body: commands,
    });

    console.log(
      "Los comandos de la aplicación (/) se actualizaron correctamente."
    );
  } catch (error) {
    console.error("Error al registrar los comandos (/):", error);
  }
}

module.exports = { deployCommands };
