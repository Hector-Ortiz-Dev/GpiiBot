const GuildConfig = require("../guildConfig");
const assets = require("../../assets.json");
const { EmbedBuilder, AuditLogEvent } = require("discord.js");

async function getLogChannel(guild) {
  const config = await GuildConfig.findOne({ guildId: guild.id });
  if (!config || !config.logChannelId) return null;
  return guild.channels.cache.get(config.logChannelId);
}

const channelTypes = {
  0: "Texto",
  2: "Voz",
  4: "Categoría",
  5: "Anuncios",
  10: "Hilo de noticias",
  11: "Hilo público",
  12: "Hilo privado",
  13: "Stage",
  15: "Foro",
};

module.exports = {
  channelCreate: async (channel) => {
    console.log("//////////  Canal creado  //////////");

    try {
      const aChannel = await getLogChannel(channel.guild);
      if (!aChannel) return;

      const auditLogs = await channel.guild.fetchAuditLogs({
        type: AuditLogEvent.ChannelCreate,
        limit: 5,
      });

      const log = auditLogs.entries.find(
        (l) =>
          l.target.id === channel.id && Date.now() - l.createdTimestamp < 5000
      );
      if (!log) return;

      const { executor } = log;
      const type = channelTypes[channel.type] || "Desconocido";

      const embed = new EmbedBuilder()
        .setColor("Green")
        .setTitle("Canal creado")
        .setThumbnail(assets.images.channelCreateThumbnail)
        .setImage(assets.images.channelCreateImage)
        .addFields(
          {
            name: "Nombre del canal",
            value: `${channel.name}  (<#${channel.id}>)`,
          },
          { name: "Tipo de canal", value: type, inline: true },
          { name: "Creado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} creó un canal`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error al ejecutar el comando "channelCreate"');
      console.log(error);
    }
  },

  channelDelete: async (channel) => {
    console.log("//////////  Canal eliminado  //////////");
    try {
      const aChannel = await getLogChannel(channel.guild);
      if (!aChannel) return;

      const auditLogs = await channel.guild.fetchAuditLogs({
        type: AuditLogEvent.ChannelDelete,
        limit: 5,
      });

      const log = auditLogs.entries.find(
        (l) =>
          l.target.id === channel.id && Date.now() - l.createdTimestamp < 5000
      );
      // Si no se encuentra un registro específico, es mejor no registrar nada
      // para evitar atribuir la acción a la persona equivocada.
      if (!log) return;

      const { executor } = log;
      const type = channelTypes[channel.type] || "Desconocido";

      const embed = new EmbedBuilder()
        .setColor("Red")
        .setTitle("Canal eliminado")
        .setThumbnail(assets.images.channelDeleteThumbnail)
        .setImage(assets.images.channelDeleteImage)
        .addFields(
          { name: "Nombre del canal", value: `\`${channel.name}\`` },
          { name: "Tipo de canal", value: type, inline: true },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} eliminó un canal`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "channelDelete":', error);
    }
  },

  guildBanAdd: async (ban) => {
    console.log("//////////  Miembro baneado  //////////");
    try {
      const aChannel = await getLogChannel(ban.guild);
      if (!aChannel) return;

      const auditLogs = await ban.guild.fetchAuditLogs({
        type: AuditLogEvent.MemberBanAdd,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log || log.target.id !== ban.user.id) return;

      const { executor, reason } = log;

      const embed = new EmbedBuilder()
        .setColor("Red")
        .setTitle("Miembro baneado")
        .setThumbnail(assets.images.guildBanAddThumbnail)
        .setImage(assets.images.guildBanAddImage)
        .addFields(
          { name: "Miembro", value: `${ban.user.tag} (<@${ban.user.id}>)` },
          { name: "Baneado por", value: `<@${executor.id}>` },
          { name: "Motivo", value: reason || "Sin motivo especificado." }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} baneó a ${ban.user.username}`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "guildBanAdd":', error);
    }
  },

  guildBanRemove: async (ban) => {
    console.log("//////////  Miembro desbaneado  //////////");
    try {
      const aChannel = await getLogChannel(ban.guild);
      if (!aChannel) return;

      const auditLogs = await ban.guild.fetchAuditLogs({
        type: AuditLogEvent.MemberBanRemove,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log || log.target.id !== ban.user.id) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setColor("Yellow")
        .setTitle("Usuario desbaneado")
        .setThumbnail(assets.images.guildBanRemoveThumbnail)
        .setImage(assets.images.guildBanRemoveImage)
        .addFields(
          { name: "Miembro", value: `${ban.user.tag} (<@${ban.user.id}>)` },
          { name: "Desbaneado por", value: `<@${executor.id}>` }
        )
        .setFooter({
          iconURL: executor.displayAvatarURL(),
          text: `${executor.username} desbaneó a ${ban.user.username}`,
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "guildBanRemove":', error);
    }
  },

  messageDelete: async (message) => {
    if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes borrados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje eliminado  //////////");

    try {
      const fetchedLogs = await message.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.MessageDelete,
      });

      // Encuentra el registro de auditoría relevante
      const deletionLog = fetchedLogs.entries.first();

      // Si no hay registro, o el registro es antiguo, asumimos que el autor borró su propio mensaje.
      let executor = message.author;
      if (deletionLog) {
        const { target, createdTimestamp } = deletionLog;
        // Comprueba si el registro es reciente y si el objetivo es el autor del mensaje
        if (
          target.id === message.author.id &&
          Date.now() - createdTimestamp < 5000
        ) {
          executor = deletionLog.executor;
        }
      }

      const textContent = message.content;
      const attachments = message.attachments;

      // Si no hay contenido de texto NI archivos adjuntos, no registrar.
      if (!textContent && attachments.size === 0) return;

      const embed = new EmbedBuilder()
        .setTitle("Mensaje eliminado")
        .setColor("Red")
        .setThumbnail(assets.images.messageDeleteThumbnail)
        .addFields(
          {
            name: "Autor del mensaje",
            value: `<@${message.author.id}>`,
            inline: true,
          },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true },
          {
            name: "Canal del mensaje",
            value: `${message.channel}`,
            inline: false,
          }
        )
        .setFooter({
          text: `Mensaje eliminado por ${executor.username}`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      if (textContent) {
        embed.addFields({
          name: "Contenido del mensaje",
          value: `\`\`\`${textContent}\`\`\``,
          inline: false,
        });
      }

      if (attachments.size > 0) {
        const firstAttachment = attachments.first();
        // Si el primer adjunto es una imagen, la mostramos en el embed.
        if (firstAttachment.contentType?.startsWith("image/")) {
          embed.setImage(firstAttachment.proxyURL);
        }

        embed.addFields({
          name: "Archivos adjuntos",
          value: attachments.map((a) => `${a.name}`).join("\n"),
        });
      }

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "messageDelete":', error);
    }
  },

  messageUpdate: async (message, newMessage) => {
    if (message.author.bot) return; // Si el mensaje fue enviado por un bot, no hace nada

    const aChannel = await getLogChannel(message.guild);
    if (!aChannel) return;

    // No registrar mensajes editados en el mismo canal de logs
    if (message.channel.id === aChannel.id) return;

    console.log("//////////  Mensaje editado  //////////");

    try {
      const oldContent = message.content;
      const newContent = newMessage.content;

      // Si el contenido no cambió (ej: solo se cargó un embed), no hace nada.
      if (oldContent === newContent) return;
      // Si el mensaje antiguo está vacío, no registrar.
      if (!oldContent) return;

      const embed = new EmbedBuilder()
        .setTitle("Mensaje editado")
        .setColor("Yellow")
        .setURL(newMessage.url)
        .setThumbnail(assets.images.messageUpdateThumbnail)
        .setImage(assets.images.messageUpdateImage)
        .addFields(
          { name: "Autor", value: `<@${message.author.id}>` },
          { name: "Canal", value: `${message.channel}` },
          {
            name: "Mensaje antiguo",
            value: `\`\`\`${oldContent.slice(0, 1020)}\`\`\``,
          },
          {
            name: "Mensaje nuevo",
            value: `\`\`\`${newContent.slice(0, 1020)}\`\`\``,
          }
        )
        .setFooter({
          text: `${message.author.username} editó un mensaje`,
          iconURL: message.author.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "messageUpdate":', error);
    }
  },

  roleCreate: async (role) => {
    console.log("//////////  Rol creado  //////////");
    try {
      const aChannel = await getLogChannel(role.guild);
      if (!aChannel) return;

      const auditLogs = await role.guild.fetchAuditLogs({
        type: AuditLogEvent.RoleCreate,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setTitle("Rol creado")
        .setColor("Green")
        .setImage(assets.images.roleCreateImage)
        .setThumbnail(assets.images.roleCreateThumbnail)
        .addFields(
          { name: "Rol", value: `<@&${role.id}>`, inline: true },
          { name: "Creado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          text: `${executor.username} creó un rol`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "roleCreate":', error);
    }
  },

  roleDelete: async (role) => {
    console.log("//////////  Rol eliminado  //////////");
    try {
      const aChannel = await getLogChannel(role.guild);
      if (!aChannel) return;

      const auditLogs = await role.guild.fetchAuditLogs({
        type: AuditLogEvent.RoleDelete,
        limit: 1,
      });

      const log = auditLogs.entries.first();
      if (!log) return;

      const { executor } = log;

      const embed = new EmbedBuilder()
        .setTitle("Rol eliminado")
        .setColor("Red")
        .setImage(assets.images.roleDeleteImage)
        .setThumbnail(assets.images.roleDeleteThumbnail)
        .addFields(
          { name: "Nombre del Rol", value: `\`${role.name}\``, inline: true },
          { name: "Eliminado por", value: `<@${executor.id}>`, inline: true }
        )
        .setFooter({
          text: `${executor.username} eliminó un rol`,
          iconURL: executor.displayAvatarURL(),
        })
        .setTimestamp();

      await aChannel.send({ embeds: [embed] });
    } catch (error) {
      console.log('Error en el evento "roleDelete":', error);
    }
  },
};
