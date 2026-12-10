// Requerimientos
require('dotenv').config();

const mongoose = require("mongoose");
const Discord = require("discord.js");
const fs = require("node:fs");
const config = require("../config.json");
const { time, timeStamp } = require("node:console");

const mongodbURL = process.env.MONGODB_URL;
const token = process.env.DISCORD_TOKEN;
const bot_version = config.bot_version;

const modLogs = require("./events/modLogs.js");
const canvasUtils = require("./canvasUtils.js");
const GuildConfig = require("./guildConfig.js");

// This is your client. Some people call it `bot`, some people call it `self`,
// some might call it `cootchie`. Either way, when you see `client.something`, or `bot.something`,
// this is what we're refering to. Your client.
const client = new Discord.Client({
  intents: [
    Discord.GatewayIntentBits.Guilds,
    Discord.GatewayIntentBits.GuildMembers,
    Discord.GatewayIntentBits.GuildModeration,
    Discord.GatewayIntentBits.GuildMessages,
    Discord.GatewayIntentBits.MessageContent,
  ],
});
client.commands = new Discord.Collection();
client.commandArray = [];

// Comandos {/}
let commands = [];
fs.readdirSync("src/slash_commands").forEach((file) => {
  console.log("//////////  " + file + "  //////////");
  const command = require("./slash_commands/" + file);
  commands.push(command.data.toJSON());
});

const rest = new Discord.REST({ version: "10" }).setToken(token);

(async () => {
  try {
    console.log(
      "Comenzó la actualización de los comandos de la aplicación (/)."
    );

    await rest.put(Discord.Routes.applicationCommands("1129594807321370675"), {
      body: commands,
    });

    console.log(
      "Los comandos de la aplicación (/) se actualizaron correctamente."
    );
  } catch (error) {
    console.error(error);
  }
})();

client.on("ready", async (client) => {
  // Evento cuando el bot se enciende
  console.log(`::: ${bot_version} está en línea :::`);

  // Mensaje de actividad
  client.user.setActivity(`[GpiiBot ${bot_version}]`);

  if (!mongodbURL) {
    console.warn(
      "MONGODB_URL no está definida. El bot continuará sin conexión a la base de datos."
    );
    return;
  }

  try {
    await mongoose.connect(mongodbURL);
    if (mongoose.connection.readyState === 1) {
      console.log("GpiiBot conectado a la base de datos.");
    }
  } catch (error) {
    console.error("Error al conectar GpiiBot a la base de datos:", error);
  }
});

client.on("guildCreate", (guild) => {
  // This event triggers when the bot joins a guild.
  console.log(
    `Me he unido al servidor: ${guild.name} (id: ${guild.id}). El servidor ${guild.memberCount} miembros!`
  );
  client.user.setActivity(`[GpiiBot ${bot_version}]`);
});

client.on("guildDelete", (guild) => {
  // this event triggers when the bot is removed from a guild.
  console.log(`Me sacaron del servidor: ${guild.name} (id: ${guild.id})`);
  client.user.setActivity(`[GpiiBot ${bot_version}]`);
});

// Ejecucion de comandos
client.on("messageCreate", async (message) => {
  //Si el autor del mensaje es un bot hace return
  if (message.author.bot) return;
  //Si el contenido del mensaje no comienza con el prefix hace return
  if (!message.content.toLowerCase().startsWith(config.prefix)) return;

  console.log("Mensaje detectado");
  const command = message.content.toLowerCase().slice(2).split(" ")[0];
  console.log("//////////  " + command + "  //////////");

  try {
    const executeCommand = require("./commands/" + command + ".js");
    executeCommand(message, client);
  } catch (error) {
    console.log("No se pudo encontrar el comando: " + command);
  }
});

// Nuevo miembro en el server
client.on("guildMemberAdd", async (member) => {
  if (member.user.bot) return;

  try {
    const config = await GuildConfig.findOne({ guildId: member.guild.id });
    if (!config || !config.welcomeChannelId) return;

    const channel = member.guild.channels.cache.get(config.welcomeChannelId);
    if (!channel) return;

    console.log(`${member.user.username} se ha unido a ${member.guild.name}`);
    const attachment = await canvasUtils.createWelcomeImage(member);
    channel.send({
      content: `<@${member.id}> se ha unido al servidor!`,
      files: [attachment],
    });
  } catch (error) {
    const errorConfig = await GuildConfig.findOne({ guildId: member.guild.id });
    const channellog = errorConfig
      ? member.guild.channels.cache.get(errorConfig.logChannelId)
      : null;
    if (channellog) {
      channellog.send(
        "Error al generar la imagen de bienvenida:\n" + error.message
      );
    }
    console.log(error);
  }
});

// Un miembro ha dejado el server
client.on("guildMemberRemove", async (member) => {
  if (member.user.bot) return;

  try {
    const config = await GuildConfig.findOne({ guildId: member.guild.id });
    if (!config || !config.welcomeChannelId) return;

    const channel = member.guild.channels.cache.get(config.welcomeChannelId);
    if (!channel) return;

    console.log(`${member.user.username} ha dejado ${member.guild.name}`);
    const attachment = await canvasUtils.createLeaveImage(member);
    channel.send({
      content: `${member.user.username} se ha perdido en el abismo y desapareció del servidor.`,
      files: [attachment],
    });
  } catch (error) {
    const errorConfig = await GuildConfig.findOne({ guildId: member.guild.id });
    const channellog = errorConfig
      ? member.guild.channels.cache.get(errorConfig.logChannelId)
      : null;
    if (channellog) {
      channellog.send(
        "Error al generar la imagen de despedida:\n" + error.message
      );
    }
    console.log(error);
  }
});

// Handler de interacciones
client.on("interactionCreate", async (interaction) => {
  try {
    console.log("//// INTERACCION //////");
    // Si la intreaccion es un slash command
    if (interaction.isChatInputCommand()) {
      const { commandName } = interaction;
      console.log("commandName: " + interaction.commandName);
      const command = require("./slash_commands/" + commandName + ".js");
      command.execute(interaction);
    } else {
      // Si la interaccion es un boton
      const { customId } = interaction;
      console.log("customId:" + interaction);
      const execute = require("./interactions/" + customId + ".js");
      execute(interaction);
    }
  } catch (error) {
    console.log(error);
  }
});

client.on("channelCreate", async (channel) => {
  await modLogs.channelCreate(channel, Discord);
});

client.on("channelDelete", async (channel) => {
  await modLogs.channelDelete(channel, Discord);
});

client.on("guildBanAdd", async (member) => {
  await modLogs.guildBanAdd(member, Discord);
});

client.on("guildBanRemove", async (member) => {
  await modLogs.guildBanRemove(member, Discord);
});

client.on("messageDelete", async (message) => {
  await modLogs.messageDelete(message, Discord);
});

client.on("messageUpdate", async (message, newMessage) => {
  await modLogs.messageUpdate(message, newMessage, Discord);
});

client.on("roleCreate", async (role) => {
  await modLogs.roleCreate(role, Discord);
});

client.on("roleDelete", async (role) => {
  await modLogs.roleDelete(role, Discord);
});

// Conectarse
client.login(token);
