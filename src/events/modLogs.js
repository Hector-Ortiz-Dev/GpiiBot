const GuildConfig = require("../guildConfig");
const assets = require("../../assets.json");
const { EmbedBuilder, AuditLogEvent } = require("discord.js");

async function getLogChannel(guild) {
  const config = await GuildConfig.findOne({ guildId: guild.id });
  if (!config || !config.logChannelId) return null;
  return guild.channels.cache.get(config.logChannelId);
}

module.exports = {
  channelCreate: async (channel, Discord) => {
    console.log("//////////  Canal creado  //////////");

    try {
      const aChannel = await getLogChannel(channel.guild);
      if (!aChannel) return;
      channel.guild
        .fetchAuditLogs({
          type: Discord.AuditLogEvent.ChannelCreate,
        })
        .then(async (audit) => {
          const { executor } = audit.entries.first();

          const name = channel.name;
          const id = channel.id;
          let type = channel.type;

          if (type == 0) type = "Texto";
          if (type == 2) type = "Voz";
          if (type == 4) type = "Categoría";
          if (type == 5) type = "Noticias";
          if (type == 6) type = "Tienda";
          if (type == 13) type = "Hilo de texto";
          if (type == 15) type = "Hilo de voz";

          const embed = new Discord.EmbedBuilder()
            .setColor("Green")
            .setTitle("Canal creado")
            .setThumbnail(assets.images.channelCreateThumbnail)
            .setImage(assets.images.channelCreateImage)
            .addFields({
              name: "Nombre del canal",
              value: `${name}  (<#${id}>)`,
              inline: false,
            })
            .addFields({
              name: "Tipo de canal",
              value: `${type}`,
              inline: false,
            })
            .addFields({ name: "Id del canal", value: `${id}`, inline: false })
            .addFields({
              name: "Creado por",
              value: `<@${executor.id}>`,
              inline: false,
            })
            .setFooter({
              iconURL: executor.displayAvatarURL(),
              text: `${executor.username} creó un canal`,
            })
            .setTimestamp();

          aChannel.send({ embeds: [embed] });
        });
    } catch (error) {
      console.log('Error al ejecutar el comando "channelCreate"');
      console.log(error);
    }
  },

  channelDelete: async (channel, Discord) => {
    console.log("//////////  Canal eliminado  //////////");

    const aChannel = await getLogChannel(channel.guild);
    if (!aChannel) return;
    channel.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.ChannelDelete,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const name = channel.name;
        const id = channel.id;
        let type = channel.type;

        if (type == 0) type = "Texto";
        if (type == 2) type = "Voz";
        if (type == 4) type = "Categoría";
        if (type == 5) type = "Noticias";
        if (type == 6) type = "Tienda";
        if (type == 13) type = "Hilo de texto";
        if (type == 15) type = "Hilo de voz";

        const embed = new Discord.EmbedBuilder()
          .setColor("Red")
          .setTitle("Canal eliminado")
          .setThumbnail(assets.images.channelDeleteThumbnail)
          .setImage(assets.images.channelDeleteImage)
          .addFields({
            name: "Nombre del canal",
            value: `${name}`,
            inline: false,
          })
          .addFields({ name: "Tipo de canal", value: `${type}`, inline: false })
          .addFields({ name: "Id del canal", value: `${id}`, inline: false })
          .addFields({
            name: "Borrado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            iconURL: executor.displayAvatarURL(),
            text: `${executor.username} eliminó un canal`,
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  guildBanAdd: async (member, Discord) => {
    console.log("//////////  Miembro baneado  //////////");

    const aChannel = await getLogChannel(member.guild);
    if (!aChannel) return;
    member.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.GuildBanAdd,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const name = member.user.username;
        const id = member.user.id;
        const reason = audit.entries.first().reason;

        const embed = new Discord.EmbedBuilder()
          .setColor("Red")
          .setTitle("Miembro baneado")
          .setThumbnail(assets.images.guildBanAddThumbnail)
          .setImage(assets.images.guildBanAddImage)
          .addFields({
            name: "Nombre del baneado",
            value: `${name} (<@${id}>)`,
            inline: false,
          })
          .addFields({
            name: "Id del baneado",
            value: `${id}`,
            inline: false,
          })
          .addFields({
            name: "Motivo de baneo",
            value: `${reason || "Sin motivo"}`,
            inline: false,
          })
          .addFields({
            name: "Baneado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            iconURL: executor.displayAvatarURL(),
            text: `${executor.username} baneó a ${name}`,
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  guildBanRemove: async (member, Discord) => {
    console.log("//////////  Miembro desbaneado  //////////");

    const aChannel = await getLogChannel(member.guild);
    if (!aChannel) return;
    member.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.GuildBanRemove,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const name = member.user.username;
        const id = member.user.id;

        const embed = new Discord.EmbedBuilder()
          .setColor("Yellow")
          .setTitle("Usuario desbaneado")
          .setThumbnail(assets.images.guildBanRemoveThumbnail)
          .setImage(assets.images.guildBanRemoveImage)
          .addFields({
            name: "Nombre del desbaneado",
            value: `${name} (<@${id}>)`,
            inline: false,
          })
          .addFields({
            name: "Id del desbaneado",
            value: `${id}`,
            inline: false,
          })
          .addFields({
            name: "Desbaneado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            iconURL: executor.displayAvatarURL(),
            text: `${executor.username} desbaneó a ${name}`,
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  messageDelete: async (message, Discord) => {
    if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes borrados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje eliminado  //////////");

    message.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.MessageDelete,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const mes = message.content;
        if (!mes) return;

        const embed = new Discord.EmbedBuilder()
          .setTitle("Mensaje eliminado")
          .setColor("Red")
          .setImage(assets.images.messageDeleteImage)
          .setThumbnail(assets.images.messageDeleteThumbnail)
          .addFields({
            name: "Contenido del mensaje",
            value: `${mes}`,
            inline: false,
          })
          .addFields({
            name: "Canal del mensaje",
            value: `${message.channel}`,
            inline: false,
          })
          .addFields({
            name: "Eliminado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            text: `${executor.username} eliminó un mensaje`,
            iconURL: executor.displayAvatarURL(),
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  messageUpdate: async (message, newMessage, Discord) => {
    if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes editados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje editado  //////////");

    message.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.MessageUpdate,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const mes = message.content;

        // Si el mensaje no tiene contenido, no hace nada
        if (!mes) return;
        // Si el mensaje es un enlace, no hace nada
        if (mes.includes("http")) {
          return;
        } else if (mes.includes("https")) {
          return;
        }

        const embed = new Discord.EmbedBuilder()
          .setTitle("Mensaje editado")
          .setColor("Yellow")
          .setThumbnail(assets.images.messageUpdateThumbnail)
          .setImage(assets.images.messageUpdateImage)
          .addFields({
            name: "Antiguo mensaje",
            value: `${mes}`,
            inline: false,
          })
          .addFields({
            name: "Nuevo mensaje",
            value: `${newMessage}`,
            inline: false,
          })
          .addFields({
            name: "Canal del mensaje",
            value: `${message.channel}`,
            inline: false,
          })
          .addFields({
            name: "Editado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            text: `${executor.username} editó un mensaje`,
            iconURL: executor.displayAvatarURL(),
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  roleCreate: async (role, Discord) => {
    console.log("//////////  Rol creado  //////////");

    const aChannel = await getLogChannel(role.guild);
    if (!aChannel) return;
    role.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.RoleCreate,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const embed = new Discord.EmbedBuilder()
          .setTitle("Rol creado")
          .setColor("Green")
          .setImage(assets.images.roleCreateImage)
          .setThumbnail(assets.images.roleCreateThumbnail)
          .addFields({ name: "Rol", value: `<@&${role.id}>`, inline: false })
          .addFields({
            name: "Creado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            text: `${executor.username} creó un rol`,
            iconURL: executor.displayAvatarURL(),
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },

  roleDelete: async (role, Discord) => {
    console.log("//////////  Rol eliminado  //////////");

    const aChannel = await getLogChannel(role.guild);
    if (!aChannel) return;
    role.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.RoleDelete,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const embed = new Discord.EmbedBuilder()
          .setTitle("Rol eliminado")
          .setColor("Red")
          .setImage(assets.images.roleDeleteImage)
          .setThumbnail(assets.images.roleDeleteThumbnail)
          .addFields({ name: "Rol", value: `\`${role.name}\``, inline: false })
          .addFields({
            name: "Eliminado por",
            value: `<@${executor.id}>`,
            inline: false,
          })
          .setFooter({
            text: `${executor.username} eliminó un rol`,
            iconURL: executor.displayAvatarURL(),
          })
          .setTimestamp();

        aChannel.send({ embeds: [embed] });
      });
  },
};
