// Requerimientos
const mongoose = require("mongoose");
const Discord = require("discord.js");
const fs = require("fs");
const path = require("path");
const config = require("../config.json");
const { time, timeStamp } = require("node:console");

const mongodbURL = config.mongodburl;
const token = config.token;
const bot_version = config.bot_version;

const modLogs = require("./events/modLogs.js");

// This is your client. Some people call it `bot`, some people call it `self`,
// some might call it `cootchie`. Either way, when you see `client.something`, or `bot.something`,
// this is what we're refering to. Your client.
const client = new Discord.Client({
  intents: 3276799,
});
client.commands = new Discord.Collection();
client.commandArray = [];

/*const functionFolders = fs.readdirSync('./src/functions');
for (const folder of functionFolders) {
  const functionFiles = fs
    .readdirSync('./src/function/${folder}')
    .filter((file) => file.endsWith('.js'));
  for (const file of functionFiles)
    require('./functions/${folder}/${file}')(client);
}*/

// Comandos {/}
let commands = [];
fs.readdirSync("src/slash_commands").forEach((file) => {
  console.log("//////////  " + file + "  //////////");
  const command = require("./slash_commands/" + file);
  commands.push(command.data.toJSON());
});

client.on("ready", async (client) => {
  // Evento cuando el bot se enciende
  console.log(`::: ${bot_version} está en línea :::`);

  if (!mongodbURL) return;

  await mongoose.connect(mongodbURL || "", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  if (mongoose.connect) console.log("GpiiBot conectado a la base de datos.");

  // Mensaje de actividad
  client.user.setActivity(`[GpiiBot ${bot_version}]`);
});

client.on("guildCreate", (guild) => {
  // This event triggers when the bot joins a guild.
  console.log(
    `Me he unido al servidor: ${guild.name} (id: ${guild.id}). El servidor ${guild.memberCount} miembros!`
  );
  client.user.setActivity(`Serving ${client.guilds.size} servers`);
});

client.on("guildDelete", (guild) => {
  // this event triggers when the bot is removed from a guild.
  console.log(`Me sacaron del servidor: ${guild.name} (id: ${guild.id})`);
  client.user.setActivity(`Serving ${client.guilds.size} servers`);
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

  const rest = new Discord.REST({ version: "10" }).setToken(token);

  (async () => {
    try {
      console.log(
        "Comenzó la actualización de los comandos de la aplicación (/)."
      );

      await rest.put(
        Discord.Routes.applicationGuildCommands(
          "1129594807321370675",
          "771927920197238784"
        ),
        { body: commands }
      );

      console.log(
        "Los comandos de la aplicación (/) se actualizaron correctamente."
      );
    } catch (error) {
      console.error(error);
    }
  })();
});

// Nuevo miembro en el server
client.on("guildMemberAdd", async (member) => {
  if (member.user.bot) return; // Si el miembro que se unió es un bot, no hace nada

  const { user } = member;
  console.log(
    "//////////  El miembro " +
      user.username +
      " se ha unido a un server  //////////"
  );

  const embed = new Discord.EmbedBuilder()
    .setTitle(`${user.username} se ha convertido en un Gpii!`)
    .setDescription("Bienvenid@ a nuestro servidor!")
    .setColor("Green")
    .setThumbnail(user.avatarURL())
    .setImage(
      "https://lh3.googleusercontent.com/pw/AP1GczMudPHL43BpgOr2OV9DAfjj1E0xgMoEVP_CkK8rHvOTF8RREzU3tlYxLLoMuDnz_AyywXQojR8J8powGM6tvrAsfee8sZchZGYoU7AlbODUH6pAXDpYWM8V2cfZ11w0WI3tat0kAExD278clblXXkzb=w630-h643-s-no-gm?authuser=0"
    )
    .setFooter({
      text: `${user.username} se ha unido al servidor`,
      iconURL: client.user.avatarURL(),
    })
    .setTimestamp();

  // const button = new Discord.ActionRowBuilder().addComponents(
  //   new Discord.ButtonBuilder({
  //     style: 3,
  //     label: 'Saludar!',
  //     emoji: '👋',
  //     custom_id: 'saludo'
  //   })
  // );

  const channelId = "771927920792043522";
  client.channels
    .fetch(channelId)
    // .then(channel => channel.send({embeds: [embed], components: [button]}));
    .then((channel) => channel.send({ embeds: [embed] }));
});

// Un miembro ha dejado el server
client.on("guildMemberRemove", async (member) => {
  if (member.user.bot) return; // Si el miembro que salió es un bot, no hace nada

  const { user } = member;
  console.log(
    "//////////  El miembro " +
      user.username +
      " se fue del servidor  //////////"
  );
  const embed = new Discord.EmbedBuilder()
    .setTitle(`${user.username} se fue del servidor`)
    .setColor("Red")
    .setImage(
      "https://lh3.googleusercontent.com/pw/AIL4fc8T6iKYnHvYE3urtGYHWU6HeqmOJVnbYenTUz7TMr8Ie6w_McOSnMw0UNR8AC0ya-zXftEaFifiHMpcWxhfheCMtyvQQcxG3Kp4hOl08yDSh8dm1IEc_skCbCTGAW6t2iPY-Fofptv7dmgvcxM7Wb5b=w740-h740-s-no"
    )
    .setThumbnail(user.avatarURL())
    .setFooter({
      text: `${user.username} se fue del servidor`,
      iconURL: client.user.avatarURL(),
    })
    .setTimestamp();

  const channelId = "771927920792043522";
  client.channels
    .fetch(channelId)
    .then((channel) => channel.send({ embeds: [embed] }));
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
      console.log("customId:" + interaction + " " + customId);

      // try para buscar el archivo del boton
      try {
        const interactionFilePath = path.join(
          "src",
          "interactions",
          `${customId}.js`
        );
        const celhaInteractionFilePath = path.join(
          "src",
          "interactions",
          "celha",
          `${customId}.js`
        );
        console.log("interactionFilePath: " + interactionFilePath);
        console.log("celhaInteractionFilePath: " + celhaInteractionFilePath);

        if (fs.existsSync(interactionFilePath)) {
          // Si el archivo existe
          console.log("Found the file in interactions");
          const execute = require("./interactions/" + customId + ".js");
          execute(interaction);
        } else if (fs.existsSync(celhaInteractionFilePath)) {
          // Si el archivo existe
          console.log("Found the file in interactions/celha");
          const execute = require("./interactions/celha/" + customId + ".js");
          execute(interaction);
        } else {
          // Si el archivo no existe
          console.log("File not found in interactions");
        }
      } catch (requireError) {
        // Error al requerir el archivo
        console.error(
          `Error requiring module for customId '${customId}':`,
          requireError
        );
      }
    }
  } catch (error) {
    // Error al ejecutar la interaccion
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
