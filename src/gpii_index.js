// Requerimientos
const mongoose = require("mongoose");
const Discord = require("discord.js");
const fs = require("node:fs");
const config = require("../config.json");
const { time, timeStamp } = require("node:console");

const mongodbURL = config.mongodburl;
const token = config.token;
const bot_version = config.bot_version;

const modLogs = require("./events/modLogs.js");

const { AttachmentBuilder } = require("discord.js");
const Canvas = require("canvas");
const { registerFont } = require("canvas");

// This is your client. Some people call it `bot`, some people call it `self`,
// some might call it `cootchie`. Either way, when you see `client.something`, or `bot.something`,
// this is what we're refering to. Your client.
const client = new Discord.Client({
  intents: 3276799,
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

  function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y); // Comenzar en la esquina superior izquierda, pero desplazado por el radio
    ctx.lineTo(x + width - radius, y); // Línea hacia la esquina superior derecha, menos el radio
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius); // Arco hacia abajo a la derecha
    ctx.lineTo(x + width, y + height - radius); // Línea hacia la esquina inferior derecha
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height); // Arco hacia la izquierda abajo
    ctx.lineTo(x + radius, y + height); // Línea hacia la esquina inferior izquierda
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius); // Arco hacia arriba a la izquierda
    ctx.lineTo(x, y + radius); // Línea hacia arriba
    ctx.quadraticCurveTo(x, y, x + radius, y); // Arco hacia la derecha arriba
    ctx.closePath();
    ctx.clip(); // Clip el rectángulo con bordes redondeados
  }

  try {
    registerFont("src/fonts/MarkoOne.ttf", { family: "MarkoOne" }); // Register the font
    registerFont("src/fonts/genshin.ttf", { family: "Genshin Impact DRIP FONT" }); // Register the font
    registerFont("src/fonts/Khaenriah.ttf", { family: "Khaenriah" }); // Register the font


    // Function to apply text to the canvas
    const applyText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 10)}px MarkoOne`;
      } while (ctx.measureText(text).width > canvas.width - 500);

      return ctx.font;
    };

    // Function to apply big text to the canvas
    const bigText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 60;

      do {
        ctx.font = `${(fontSize -= 1)}px Genshin Impact DRIP FONT`;
      } while (ctx.measureText(text).width > 360); // Mientras el texto sea mayor al ancho del canvas

      return ctx.font;
    };

    // Function to apply abyss text to the canvas
    const abyssText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 1)}px Khaenriah`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    const canvas = Canvas.createCanvas(1028, 468); // Create the canvas
    const ctx = canvas.getContext("2d"); // Create the context

    const background = await Canvas.loadImage(`src/images/welcomegpii.png`); // Load the background image

    const user = member; // Get the user
    const channel = member.guild.channels.cache.get("771927920792043522"); // ID del canal de bienvenida

    ctx.drawImage(background, 0, 0, canvas.width, canvas.height); // Draw the background

    // Draw the text 'New Gpii Unlocked'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = applyText(canvas, `New Gpii Unlocked`);
    ctx.fillText(`New Gpii Unlocked`, 204, 197);

    // Draw the user's name
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = bigText(canvas, `${user.user.username}`);
    ctx.fillText(`${user.user.username}`, 204, 248);

    // Draw the user's number 'Member no.##'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = applyText(canvas, `Gpii no.${user.guild.memberCount}`);
    ctx.fillText(`Gpii no.${user.guild.memberCount}`, 204, 320);

    // Draw the Abyss user's name'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = abyssText(canvas, `${user.user.username}`);
    ctx.fillText(`${user.user.username}`, 30, 40);

    // Draw the guild's name
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.font = applyText(canvas, `${user.guild.name}`);
    ctx.fillText(`${user.guild.name}`, 998, 438);

    // Draw stars
    const star = await Canvas.loadImage(`src/images/star.png`); // Load the star image

    const starX = 220.5 - 18.5; // Posición x de la estrella
    const starY = 272 - 18; // Posición y de la estrella

    ctx.drawImage(star, starX, starY, 37, 36); // Draw the star

    // Draw the user's avatar
    const imgX = 690 - 125; // Posición x del avatar
    const imgY = 234 - 125; // Posición y del avatar

    // Llamar la función para crear una máscara con bordes redondeados
    console.log("Dibujando cuadro redondeado para avatar");
    drawRoundedRect(ctx, imgX, imgY, 250, 250, 50); // posición (x, y), ancho, alto, radio de las esquinas

    // Load the user's avatar
    console.log("Obteniendo avatar de " + user.user.username);
    const avatar = await Canvas.loadImage(
      user.displayAvatarURL({ size: 1024, extension: "png" })
    ); 

    console.log("Dibujando avatar");
    ctx.drawImage(avatar, imgX, imgY, 250, 250); // Draw the avatar

    console.log("Enviando imagen"); // Log the message
    const attachment = new AttachmentBuilder(
      await canvas.toBuffer("image/png"),
      {
        // Create the attachment
        name: `welcome-${user.id}.png`,
      }
    );

    console.log("Enviando mensaje");
    channel.send({
      content: `El nuevo gpii <@${user.id}> se ha unido al servidor!`,
      files: [attachment],
    });
  } catch (error) {
    const channellog = member.guild.channels.cache.get("1227916697101406230"); // ID del canal de logs

    channellog.send(
      "Error al ejectuar el comando >welcome<\n" + error.message
    );
    console.log(error);
  }

  // const { user } = member;
  // console.log(
  //   "//////////  El miembro " +
  //     user.username +
  //     " se ha unido a un server  //////////"
  // );

  // const embed = new Discord.EmbedBuilder()
  //   .setTitle(`${user.username} se ha convertido en un Gpii!`)
  //   .setDescription("Bienvenid@ a nuestro servidor!")
  //   .setColor("Green")
  //   .setThumbnail(user.avatarURL())
  //   .setImage(
  //     "https://lh3.googleusercontent.com/pw/AP1GczMudPHL43BpgOr2OV9DAfjj1E0xgMoEVP_CkK8rHvOTF8RREzU3tlYxLLoMuDnz_AyywXQojR8J8powGM6tvrAsfee8sZchZGYoU7AlbODUH6pAXDpYWM8V2cfZ11w0WI3tat0kAExD278clblXXkzb=w630-h643-s-no-gm?authuser=0"
  //   )
  //   .setFooter({
  //     text: `${user.username} se ha unido al servidor`,
  //     iconURL: client.user.avatarURL(),
  //   })
  //   .setTimestamp();

  // const channelId = "771927920792043522";
  // client.channels
  //   .fetch(channelId)
  //   // .then(channel => channel.send({embeds: [embed], components: [button]}));
  //   .then((channel) => channel.send({ embeds: [embed] }));
});

// Un miembro ha dejado el server
client.on("guildMemberRemove", async (member) => {
  if (member.user.bot) return; // Si el miembro que salió es un bot, no hace nada

  try {
    registerFont("src/fonts/MarkoOne.ttf", { family: "MarkoOne" }); // Register the font
    registerFont("src/fonts/Khaenriah.ttf", { family: "Khaenriah" }); // Register the font
    registerFont("src/fonts/genshin.ttf", { family: "Genshin Impact DRIP FONT" }); // Register the font

    // Function to apply text to the canvas
    const applyText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 10)}px Genshin Impact DRIP FONT`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    // Function to apply abyss text to the canvas
    const abyssText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 70;

      do {
        ctx.font = `${(fontSize -= 1)}px Khaenriah`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    const canvas = Canvas.createCanvas(1028, 468); // Create the canvas
    const ctx = canvas.getContext("2d"); // Create the context

    const background = await Canvas.loadImage(`src/images/leavegpii.png`); // Load the background image

    const user = member; // Get the user
    const channel = member.guild.channels.cache.get("771927920792043522"); // ID del canal de despedida

    ctx.drawImage(background, 0, 0, canvas.width, canvas.height); // Draw the background
    
    // Draw the abyss text 'User is dead'
    ctx.fillStyle = '#f5563c';
    ctx.textAlign = 'center';
    ctx.font = abyssText(canvas, `${user.user.username} is dead`);
    ctx.fillText(`${user.user.username} is dead`, 514, 100);

    // Draw the text 'se ha perdido en el abismo'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = applyText(canvas, `${user.user.username} se ha perdido en el abismo`);
    ctx.fillText(`${user.user.username} se ha perdido en el abismo`, 514, 420);

    const x = 519;
    const y = 239;

    // Draw the user's avatar
    const imgX = x - 100; // Posición x del avatar
    const imgY = y - 100; // Posición y del avatar

    // Draw the rounded avatar
    console.log("Dibujando avatar redondeado");
    ctx.beginPath();
    ctx.arc(x, y, 100, 0, Math.PI * 2, true);
    ctx.closePath();
    ctx.clip();

    // Load the user's avatar
    console.log("Obteniendo avatar de " + user.user.username);
    const avatar = await Canvas.loadImage(
      user.displayAvatarURL({ size: 1024, extension: "png" })
    ); 

    console.log("Dibujando avatar");
    ctx.drawImage(avatar, imgX, imgY, 200, 200); // Draw the avatar

    console.log("Enviando imagen"); // Log the message
    const attachment = new AttachmentBuilder(
      await canvas.toBuffer("image/png"),
      {
        // Create the attachment
        name: `byebye-${user.id}.png`,
      }
    );

    console.log("Enviando mensaje");
    channel.send({
      content: `${user.user.username} se ha perdido en el abismo y dejó de ser un gpii.`,
      files: [attachment],
    });
  } catch (error) {
    channel.send(
      "Error al ejectuar el comando >> gpiibye\n" + error.message
    );
    console.log(error);
  }

  // const { user } = member;
  // console.log(
  //   "//////////  El miembro " +
  //     user.username +
  //     " se fue del servidor  //////////"
  // );
  // const embed = new Discord.EmbedBuilder()
  //   .setTitle(`${user.username} se fue del servidor`)
  //   .setColor("Red")
  //   .setImage(
  //     "https://lh3.googleusercontent.com/pw/AIL4fc8T6iKYnHvYE3urtGYHWU6HeqmOJVnbYenTUz7TMr8Ie6w_McOSnMw0UNR8AC0ya-zXftEaFifiHMpcWxhfheCMtyvQQcxG3Kp4hOl08yDSh8dm1IEc_skCbCTGAW6t2iPY-Fofptv7dmgvcxM7Wb5b=w740-h740-s-no"
  //   )
  //   .setThumbnail(user.avatarURL())
  //   .setFooter({
  //     text: `${user.username} se fue del servidor`,
  //     iconURL: client.user.avatarURL(),
  //   })
  //   .setTimestamp();

  // const channelId = "771927920792043522";
  // client.channels
  //   .fetch(channelId)
  //   .then((channel) => channel.send({ embeds: [embed] }));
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
