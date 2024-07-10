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

  const REST = new Discord.REST({ version: "9" }).setToken(token);

  (async () => {
    try {
      console.log(
        "Comenzó la actualización de los comandos de la aplicación (/)."
      );

      await REST.put(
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

  /*  
  if(command === "say") {
    console.log("Sendin message say");
    // makes the bot say something and delete the message. As an example, it's open to anyone to use. 
    // To get the "message" itself we join the `args` back into a string with spaces: 
    const sayMessage = args.join(" ");
    // Then we delete the command message (sneaky, right?). The catch just ignores the error with a cute smiley thing.
    message.delete().catch(O_o=>{}); 
    // And we get the bot to say the thing: 
    message.channel.send(sayMessage);
  }
  
  if(command === "kick") {
    // This command must be limited to mods and admins. In this example we just hardcode the role names.
    // Please read on Array.some() to understand this bit: 
    // https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Array/some?
    if(!message.member.roles.some(r=>["Administrator", "Moderator"].includes(r.name)) )
      return message.reply("Sorry, you don't have permissions to use this!");
    
    // Let's first check if we have a member and if we can kick them!
    // message.mentions.members is a collection of people that have been mentioned, as GuildMembers.
    // We can also support getting the member by ID, which would be args[0]
    let member = message.mentions.members.first() || message.guild.members.get(args[0]);
    if(!member)
      return message.reply("Please mention a valid member of this server");
    if(!member.kickable) 
      return message.reply("I cannot kick this user! Do they have a higher role? Do I have kick permissions?");
    
    // slice(1) removes the first part, which here should be the user mention or ID
    // join(' ') takes all the various parts to make it a single string.
    let reason = args.slice(1).join(' ');
    if(!reason) reason = "No reason provided";
    
    // Now, time for a swift kick in the nuts!
    await member.kick(reason)
      .catch(error => message.reply(`Sorry ${message.author} I couldn't kick because of : ${error}`));
    message.reply(`${member.user.tag} has been kicked by ${message.author.tag} because: ${reason}`);

  }
  
  if(command === "ban") {
    // Most of this command is identical to kick, except that here we'll only let admins do it.
    // In the real world mods could ban too, but this is just an example, right? ;)
    if(!message.member.roles.some(r=>["Administrator"].includes(r.name)) )
      return message.reply("Sorry, you don't have permissions to use this!");
    
    let member = message.mentions.members.first();
    if(!member)
      return message.reply("Please mention a valid member of this server");
    if(!member.bannable) 
      return message.reply("I cannot ban this user! Do they have a higher role? Do I have ban permissions?");

    let reason = args.slice(1).join(' ');
    if(!reason) reason = "No reason provided";
    
    await member.ban(reason)
      .catch(error => message.reply(`Sorry ${message.author} I couldn't ban because of : ${error}`));
    message.reply(`${member.user.tag} has been banned by ${message.author.tag} because: ${reason}`);
  }
  
  if(command === "purge") {
    // This command removes all messages from all users in the channel, up to 100.
    
    // get the delete count, as an actual number.
    const deleteCount = parseInt(args[0], 10);
    
    // Ooooh nice, combined conditions. <3
    if(!deleteCount || deleteCount < 2 || deleteCount > 100)
      return message.reply("Please provide a number between 2 and 100 for the number of messages to delete");
    
    // So we get our messages, and delete them. Simple enough, right?
    const fetched = await message.channel.fetchMessages({limit: deleteCount});
    message.channel.bulkDelete(fetched)
      .catch(error => message.reply(`Couldn't delete messages because of: ${error}`));
  }*/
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
      console.log("customId:" + interaction);
      const execute = require("./interactions/" + customId + ".js");
      execute(interaction);
    }
  } catch (error) {
    console.log(error);
  }

  // if (interaction.isButton()) {
  //   if(interaction.customId == 'saludo') return interaction.reply({content: interaction.user.username + ' te da la bienvenida a Gpii!'})
  // } else if (interaction.isChatInputCommand()) {
  // }
  // else {
  //   return;
  // };
});

// Mod Logs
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
