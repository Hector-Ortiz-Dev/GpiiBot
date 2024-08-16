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

// Mod Logs
// client.on("channelCreate", async (channel) => {
//   console.log("//////////  Canal creado  //////////");

//   try {
//     channel.guild
//       .fetchAuditLogs({
//         type: Discord.AuditLogEvent.ChannelCreate,
//       })
//       .then(async (audit) => {
//         const { executor } = audit.entries.first();

//         const name = channel.name;
//         const id = channel.id;
//         let type = channel.type;

//         if (type == 0) type = "Texto";
//         if (type == 2) type = "Voz";
//         if (type == 4) type = "Categoría";
//         if (type == 5) type = "Noticias";
//         if (type == 6) type = "Tienda";
//         if (type == 13) type = "Hilo de texto";
//         if (type == 15) type = "Hilo de voz";

//         const channelID = "1227916697101406230";
//         const aChannel = await channel.guild.channels.cache.get(channelID);

//         const embed = new Discord.EmbedBuilder()
//           .setColor("Green")
//           .setTitle("Canal creado")
//           .setThumbnail(
//             "https://lh3.googleusercontent.com/pw/AP1GczNXE6Q-oa5lcoqML762LzoLOTNCj2WNBOlhob8-n41OPF7KCRgD7N2oDW1SKyupFm6b7TTGsRcZVhqB1qB45deqKciqE_s6AUWRJ7-6nG5jMWXm0uIq1nhv1NEPNZYCq-h5G8t27BcLCN6oE9bQv6Lubg=w448-h512-s-no-gm?authuser=0"
//           )
//           .setImage(
//             "https://lh3.googleusercontent.com/pw/AP1GczNglZb2z5awr_GBc2hhA9HSVy8iV9TEbOczrhYTaRcrgP4Uxx9rmzIkcBmxodCBNM6uyiYu9lJzlABv2c5LNDZQg3-LsG_DgOb3Sk85ctqlfDmsvhREENXtjwnexfE4hXWl-XBFIpRxZP1Qd4DmMlADAw=w704-h659-s-no-gm?authuser=0"
//           )
//           .addFields({
//             name: "Nombre del canal",
//             value: `${name}  (<#${id}>)`,
//             inline: false,
//           })
//           .addFields({ name: "Tipo de canal", value: `${type}`, inline: false })
//           .addFields({ name: "Id del canal", value: `${id}`, inline: false })
//           .addFields({
//             name: "Creado por",
//             value: `<@${executor.id}>`,
//             inline: false,
//           })
//           .setFooter({
//             iconURL: executor.displayAvatarURL(),
//             text: `${executor.username} creó un canal`,
//           })
//           .setTimestamp();

//         aChannel.send({ embeds: [embed] });
//       });
//   } catch (error) {
//     console.log('Error al ejecutar el comando "channelCreate"');
//     console.log(error);
//   }
// });

// client.on("channelDelete", async (channel) => {
//   console.log("//////////  Canal eliminado  //////////");

//   channel.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.ChannelDelete,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const name = channel.name;
//       const id = channel.id;
//       let type = channel.type;

//       if (type == 0) type = "Texto";
//       if (type == 2) type = "Voz";
//       if (type == 4) type = "Categoría";
//       if (type == 5) type = "Noticias";
//       if (type == 6) type = "Tienda";
//       if (type == 13) type = "Hilo de texto";
//       if (type == 15) type = "Hilo de voz";

//       const channelID = "1227916697101406230";
//       const aChannel = await channel.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setColor("Red")
//         .setTitle("Canal eliminado")
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczNXE6Q-oa5lcoqML762LzoLOTNCj2WNBOlhob8-n41OPF7KCRgD7N2oDW1SKyupFm6b7TTGsRcZVhqB1qB45deqKciqE_s6AUWRJ7-6nG5jMWXm0uIq1nhv1NEPNZYCq-h5G8t27BcLCN6oE9bQv6Lubg=w448-h512-s-no-gm?authuser=0"
//         )
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczNU16nxbB3oZldz2MYxOc74peLNy75UbisEzgB9A-t890_xUJEQV4OX1M-PJ5jKAowrxku4MqxhD9r_QvojwlkaQi8Xarjo9GLfOjNW5LHZ1lngezDos2g71yMx4VeBaAo0ICazEcHPkBBsX02PfZ3J=w824-h704-s-no-gm?authuser=0"
//         )
//         .addFields({
//           name: "Nombre del canal",
//           value: `${name}`,
//           inline: false,
//         })
//         .addFields({ name: "Tipo de canal", value: `${type}`, inline: false })
//         .addFields({ name: "Id del canal", value: `${id}`, inline: false })
//         .addFields({
//           name: "Borrado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           iconURL: executor.displayAvatarURL(),
//           text: `${executor.username} eliminó un canal`,
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("guildBanAdd", async (member) => {
//   console.log("//////////  Miembro baneado  //////////");

//   member.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.GuildBanAdd,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const name = member.user.username;
//       const id = member.user.id;
//       const reason = audit.entries.first().reason;

//       const channelID = "1227916697101406230";
//       const aChannel = await member.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setColor("Red")
//         .setTitle("Miembro baneado")
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczPJ5aVYScquiF6EJT-TrXVQVx4hHDtV5bQ_v1-BBgF_jaL3aIv1h_50RKBVOkkvd3Qf2jXkRiwBkuG006h9q2EN3qBQflWM5PZ_SPb4qmiZm2uQCNqipDWZRBHzktjN3A6xER29x0b9T4mpt9CkFFjXlg=w640-h512-s-no-gm?authuser=0"
//         )
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczOpmBugN58W6x0n26-UPQjD9udAZgPsPVqBfuEhoExsIiM0qYGHRVMZvgOAn-_OJhgDWOXQsypPXwX2nD841z8g3L83nAi20fy3QcVy2ilmRD-XKuMfUpmcSSOEiObg-Xdt45VOaW7WeuusqDvuI1SI=w826-h808-s-no-gm?authuser=0"
//         )
//         .addFields({
//           name: "Nombre del baneado",
//           value: `${name} (<@${id}>)`,
//           inline: false,
//         })
//         .addFields({
//           name: "Id del baneado", value: `${id}`,
//           inline: false
//         })
//         .addFields({
//           name: "Motivo de baneo", value: `${reason || "Sin motivo"}`,
//           inline: false
//         })
//         .addFields({
//           name: "Baneado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           iconURL: executor.displayAvatarURL(),
//           text: `${executor.username} baneó a ${name}`,
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("guildBanRemove", async (member) => {
//   console.log("//////////  Miembro desbaneado  //////////");

//   member.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.GuildBanRemove,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const name = member.user.username;
//       const id = member.user.id;

//       const channelID = "1227916697101406230";
//       const aChannel = await member.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setColor("Yellow")
//         .setTitle("Usuario desbaneado")
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczNieTDDPpKAXv9NKaZ29PvzVC1Rg9-27Khcm-WhHwPGFd1Hij3oW5SjJdGALmHkKWst8Vx0plE84CLM2rVLO4ic3fjssMrtq7JgAhnIaC5iNsK6F67Eftj-1f7ucu-o41SFbFinsHir6SYQR--1pCBhIQ=w640-h512-s-no-gm?authuser=0"
//         )
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczNooFaHl3xso-ZFxmATx7FMXZi3A3pQFpm5ylVTcnaqs5wrjF04Proxw5l_n6NPvjubF5nCB1V6NpY_Bp04d7Kkf2B9YxE41gXYxAJjefjxWxl-0Meb6khdq7DhYrZhgAhDAmYY-B-3X4io0IROU0fu=w653-h685-s-no-gm?authuser=0"
//         )
//         .addFields({
//           name: "Nombre del desbaneado",
//           value: `${name} (<@${id}>)`,
//           inline: false,
//         })
//         .addFields({ name: "Id del desbaneado", value: `${id}`, inline: false })
//         .addFields({
//           name: "Desbaneado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           iconURL: executor.displayAvatarURL(),
//           text: `${executor.username} desbaneó a ${name}`,
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("messageDelete", async (message) => {
//   if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

//   // Omitir canal de musica, moderacion y logs
//   if (
//     message.channel.id == "880168598738444298" || //Canal de moderacion
//     message.channel.id == "1227916697101406230" || //Canal de logs
//     message.channel.id == "780188454666895390" //Canal de musica
//   )
//     return;

//   console.log("//////////  Mensaje eliminado  //////////");

//   message.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.MessageDelete,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const mes = message.content;

//       if (!mes) return;

//       const channelID = "1227916697101406230";
//       const aChannel = await message.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setTitle("Mensaje eliminado")
//         .setColor("Red")
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczMv5fD2tbGc-xdBLwD1Td_Ho9ZrvVfDdODcO8TkO1Tj24yr8g3Gl9bJTA3jl1MgLJNeob47sJE4hWvtzaVTSGzEf2fv6J3oV1gqBY_KnlARrst8RPK76V-RyoUFZ5N_W_CGSi94vIhTooINx2Ebi-HwOQ=w878-h913-s-no-gm?authuser=0"
//         )
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczPlsWODOc39IFZ4iMjES1lu8bF4aFJocuI_KEboH8VpN4aThaVqNZlZc4K7ZLb3njSc9kEMaqHBcIu7fRBsdzUovhZH6V2xEK3FJGlGi65zkD6pCsuC3NV5UN0J8HKBcyOuKeoUYwbWzqlAsl24UH7B9g=w576-h512-s-no-gm?authuser=0"
//         )
//         .addFields({
//           name: "Contenido del mensaje",
//           value: `${mes}`,
//           inline: false,
//         })
//         .addFields({
//           name: "Canal del mensaje",
//           value: `${message.channel}`,
//           inline: false,
//         })
//         .addFields({
//           name: "Eliminado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           text: `${executor.username} eliminó un mensaje`,
//           iconURL: executor.displayAvatarURL(),
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("messageUpdate", async (message, newMessage) => {
//   if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

//   // Omitir canal de musica
//   if (
//     message.channel.id == "880168598738444298" || //Canal de moderacion
//     message.channel.id == "1227916697101406230" || //Canal de logs
//     message.channel.id == "780188454666895390" //Canal de musica
//   )
//     return;

//   console.log("//////////  Mensaje editado  //////////");

//   message.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.MessageUpdate,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const mes = message.content;

//       if (!mes) return;

//       const channelID = "1227916697101406230";
//       const aChannel = await message.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setTitle("Mensaje editado")
//         .setColor("Yellow")
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczMtWMchKu_3oN9Mmah3CSaT3CzQYm32zKWWDxe8O3KTyw2thOCQ6Rp_5QFrgL8--vWd3TOQlvgIPdiAVxspumK0YO3Jvmw62WCg7qOqZm0Y4XJDOox0YNOUfQBH7fpchG-Sf9xnje--Vhdx5jik6QKcLw=w512-h512-s-no-gm?authuser=0"
//         )
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczN-cPI_qGK2_TydegoCxnOEH5hVSuvaMdSoW59JCFCQQgk2Z5CPQFVzxfvwTTJrVxOGHFkIDLsVRl6u0dvmS2w4bzk0ATf9IWCOWzuXPkamXeiuKnmDhgUEbky_TUMKhnevdOfK1P8IW8mCfbUuGQKd6A=w650-h551-s-no-gm?authuser=0"
//         )
//         .addFields({ name: "Antiguo mensaje", value: `${mes}`, inline: false })
//         .addFields({
//           name: "Nuevo mensaje",
//           value: `${newMessage}`,
//           inline: false,
//         })
//         .addFields({
//           name: "Canal del mensaje",
//           value: `${message.channel}`,
//           inline: false,
//         })
//         .addFields({
//           name: "Editado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           text: `${executor.username} editó un mensaje`,
//           iconURL: executor.displayAvatarURL(),
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("roleCreate", async (role) => {
//   console.log("//////////  Rol creado  //////////");

//   role.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.RoleCreate,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const channelID = "1227916697101406230";
//       const aChannel = await role.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setTitle("Rol creado")
//         .setColor("Green")
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczMRw3dfzdhjKhhJsGepJPmwOAp79t1IrqyBfrf4wWL0GkMUkMdWtc4akZqDgagzneHFNgqG4UWVA72YfgqKDt1Vr1-rgMB4-rZnhR9gcllvRkY-rVfvQXK0eHvo7mneuxwECVoSARCDumaLvq1x1Q2e=w582-h774-s-no-gm?authuser=0"
//         )
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczPrPKKhBYRpZHmfa2Z97kO0G3RFNhixSbZtp4gyL7lhLqo6U_oio-eMNUD0X5vnfYcycNS9IpTf0KY76DQGEW8Xf9IACIuwKPsr3L2kODG2qblk-duzcqEsmchMfEH1vuGJKY5m8JzjbH7ypOJ8-iv1rw=w512-h512-s-no-gm?authuser=0"
//         )
//         .addFields({ name: "Rol", value: `<@&${role.id}>`, inline: false })
//         .addFields({
//           name: "Creado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           text: `${executor.username} creó un rol`,
//           iconURL: executor.displayAvatarURL(),
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

// client.on("roleDelete", async (role) => {
//   console.log("//////////  Rol eliminado  //////////");

//   role.guild
//     .fetchAuditLogs({
//       type: Discord.AuditLogEvent.RoleDelete,
//     })
//     .then(async (audit) => {
//       const { executor } = audit.entries.first();

//       const channelID = "1227916697101406230";
//       const aChannel = await role.guild.channels.cache.get(channelID);

//       const embed = new Discord.EmbedBuilder()
//         .setTitle("Rol eliminado")
//         .setColor("Red")
//         .setImage(
//           "https://lh3.googleusercontent.com/pw/AP1GczO_r8-5zixOT9bdSPi4LQQNJFsnkuUjDD3Zzf-OlSF4CVb0os4_8nLYCJ7trWhGh4mjEspy6r_YS4uEGdRzmctzBJwx5OW29Da4LPHK1m0jBZca4F_WY9nOsq9oDIZ_4Magr7ahKmV3bYNFLZgBWOi6xg=w897-h897-s-no-gm?authuser=0"
//         )
//         .setThumbnail(
//           "https://lh3.googleusercontent.com/pw/AP1GczPrPKKhBYRpZHmfa2Z97kO0G3RFNhixSbZtp4gyL7lhLqo6U_oio-eMNUD0X5vnfYcycNS9IpTf0KY76DQGEW8Xf9IACIuwKPsr3L2kODG2qblk-duzcqEsmchMfEH1vuGJKY5m8JzjbH7ypOJ8-iv1rw=w512-h512-s-no-gm?authuser=0"
//         )
//         .addFields({ name: "Rol", value: `\`${role.name}\``, inline: false })
//         .addFields({
//           name: "Eliminado por",
//           value: `<@${executor.id}>`,
//           inline: false,
//         })
//         .setFooter({
//           text: `${executor.username} eliminó un rol`,
//           iconURL: executor.displayAvatarURL(),
//         })
//         .setTimestamp();

//       aChannel.send({ embeds: [embed] });
//     });
// });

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
