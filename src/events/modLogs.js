module.exports = {
  channelCreate: async (channel, Discord) => {
    console.log("//////////  Canal creado  //////////");

    try {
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

          const channelID = "1227916697101406230";
          const aChannel = await channel.guild.channels.cache.get(channelID);

          const embed = new Discord.EmbedBuilder()
            .setColor("Green")
            .setTitle("Canal creado")
            .setThumbnail(
              "https://lh3.googleusercontent.com/pw/AP1GczNXE6Q-oa5lcoqML762LzoLOTNCj2WNBOlhob8-n41OPF7KCRgD7N2oDW1SKyupFm6b7TTGsRcZVhqB1qB45deqKciqE_s6AUWRJ7-6nG5jMWXm0uIq1nhv1NEPNZYCq-h5G8t27BcLCN6oE9bQv6Lubg=w448-h512-s-no-gm?authuser=0"
            )
            .setImage(
              "https://lh3.googleusercontent.com/pw/AP1GczNglZb2z5awr_GBc2hhA9HSVy8iV9TEbOczrhYTaRcrgP4Uxx9rmzIkcBmxodCBNM6uyiYu9lJzlABv2c5LNDZQg3-LsG_DgOb3Sk85ctqlfDmsvhREENXtjwnexfE4hXWl-XBFIpRxZP1Qd4DmMlADAw=w704-h659-s-no-gm?authuser=0"
            )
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

        const channelID = "1227916697101406230";
        const aChannel = await channel.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setColor("Red")
          .setTitle("Canal eliminado")
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczNXE6Q-oa5lcoqML762LzoLOTNCj2WNBOlhob8-n41OPF7KCRgD7N2oDW1SKyupFm6b7TTGsRcZVhqB1qB45deqKciqE_s6AUWRJ7-6nG5jMWXm0uIq1nhv1NEPNZYCq-h5G8t27BcLCN6oE9bQv6Lubg=w448-h512-s-no-gm?authuser=0"
          )
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczNU16nxbB3oZldz2MYxOc74peLNy75UbisEzgB9A-t890_xUJEQV4OX1M-PJ5jKAowrxku4MqxhD9r_QvojwlkaQi8Xarjo9GLfOjNW5LHZ1lngezDos2g71yMx4VeBaAo0ICazEcHPkBBsX02PfZ3J=w824-h704-s-no-gm?authuser=0"
          )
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

    member.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.GuildBanAdd,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const name = member.user.username;
        const id = member.user.id;
        const reason = audit.entries.first().reason;

        const channelID = "1227916697101406230";
        const aChannel = await member.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setColor("Red")
          .setTitle("Miembro baneado")
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczPJ5aVYScquiF6EJT-TrXVQVx4hHDtV5bQ_v1-BBgF_jaL3aIv1h_50RKBVOkkvd3Qf2jXkRiwBkuG006h9q2EN3qBQflWM5PZ_SPb4qmiZm2uQCNqipDWZRBHzktjN3A6xER29x0b9T4mpt9CkFFjXlg=w640-h512-s-no-gm?authuser=0"
          )
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczOpmBugN58W6x0n26-UPQjD9udAZgPsPVqBfuEhoExsIiM0qYGHRVMZvgOAn-_OJhgDWOXQsypPXwX2nD841z8g3L83nAi20fy3QcVy2ilmRD-XKuMfUpmcSSOEiObg-Xdt45VOaW7WeuusqDvuI1SI=w826-h808-s-no-gm?authuser=0"
          )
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

    member.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.GuildBanRemove,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const name = member.user.username;
        const id = member.user.id;

        const channelID = "1227916697101406230";
        const aChannel = await member.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setColor("Yellow")
          .setTitle("Usuario desbaneado")
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczNieTDDPpKAXv9NKaZ29PvzVC1Rg9-27Khcm-WhHwPGFd1Hij3oW5SjJdGALmHkKWst8Vx0plE84CLM2rVLO4ic3fjssMrtq7JgAhnIaC5iNsK6F67Eftj-1f7ucu-o41SFbFinsHir6SYQR--1pCBhIQ=w640-h512-s-no-gm?authuser=0"
          )
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczNooFaHl3xso-ZFxmATx7FMXZi3A3pQFpm5ylVTcnaqs5wrjF04Proxw5l_n6NPvjubF5nCB1V6NpY_Bp04d7Kkf2B9YxE41gXYxAJjefjxWxl-0Meb6khdq7DhYrZhgAhDAmYY-B-3X4io0IROU0fu=w653-h685-s-no-gm?authuser=0"
          )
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

    // Omitir canal de musica, moderacion y logs
    if (
      message.channel.id == "880168598738444298" || //Canal de moderacion
      message.channel.id == "1227916697101406230" || //Canal de logs
      message.channel.id == "780188454666895390" //Canal de musica
    )
      return;

    console.log("//////////  Mensaje eliminado  //////////");

    message.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.MessageDelete,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const mes = message.content;

        if (!mes) return;

        const channelID = "1227916697101406230";
        const aChannel = await message.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setTitle("Mensaje eliminado")
          .setColor("Red")
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczMv5fD2tbGc-xdBLwD1Td_Ho9ZrvVfDdODcO8TkO1Tj24yr8g3Gl9bJTA3jl1MgLJNeob47sJE4hWvtzaVTSGzEf2fv6J3oV1gqBY_KnlARrst8RPK76V-RyoUFZ5N_W_CGSi94vIhTooINx2Ebi-HwOQ=w878-h913-s-no-gm?authuser=0"
          )
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczPlsWODOc39IFZ4iMjES1lu8bF4aFJocuI_KEboH8VpN4aThaVqNZlZc4K7ZLb3njSc9kEMaqHBcIu7fRBsdzUovhZH6V2xEK3FJGlGi65zkD6pCsuC3NV5UN0J8HKBcyOuKeoUYwbWzqlAsl24UH7B9g=w576-h512-s-no-gm?authuser=0"
          )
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

    // Omitir canal de musica
    if (
      message.channel.id == "880168598738444298" || //Canal de moderacion
      message.channel.id == "1227916697101406230" || //Canal de logs
      message.channel.id == "780188454666895390" //Canal de musica
    )
      return;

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

        const channelID = "1227916697101406230";
        const aChannel = await message.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setTitle("Mensaje editado")
          .setColor("Yellow")
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczMtWMchKu_3oN9Mmah3CSaT3CzQYm32zKWWDxe8O3KTyw2thOCQ6Rp_5QFrgL8--vWd3TOQlvgIPdiAVxspumK0YO3Jvmw62WCg7qOqZm0Y4XJDOox0YNOUfQBH7fpchG-Sf9xnje--Vhdx5jik6QKcLw=w512-h512-s-no-gm?authuser=0"
          )
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczN-cPI_qGK2_TydegoCxnOEH5hVSuvaMdSoW59JCFCQQgk2Z5CPQFVzxfvwTTJrVxOGHFkIDLsVRl6u0dvmS2w4bzk0ATf9IWCOWzuXPkamXeiuKnmDhgUEbky_TUMKhnevdOfK1P8IW8mCfbUuGQKd6A=w650-h551-s-no-gm?authuser=0"
          )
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

    role.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.RoleCreate,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const channelID = "1227916697101406230";
        const aChannel = await role.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setTitle("Rol creado")
          .setColor("Green")
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczMRw3dfzdhjKhhJsGepJPmwOAp79t1IrqyBfrf4wWL0GkMUkMdWtc4akZqDgagzneHFNgqG4UWVA72YfgqKDt1Vr1-rgMB4-rZnhR9gcllvRkY-rVfvQXK0eHvo7mneuxwECVoSARCDumaLvq1x1Q2e=w582-h774-s-no-gm?authuser=0"
          )
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczPrPKKhBYRpZHmfa2Z97kO0G3RFNhixSbZtp4gyL7lhLqo6U_oio-eMNUD0X5vnfYcycNS9IpTf0KY76DQGEW8Xf9IACIuwKPsr3L2kODG2qblk-duzcqEsmchMfEH1vuGJKY5m8JzjbH7ypOJ8-iv1rw=w512-h512-s-no-gm?authuser=0"
          )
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

    role.guild
      .fetchAuditLogs({
        type: Discord.AuditLogEvent.RoleDelete,
      })
      .then(async (audit) => {
        const { executor } = audit.entries.first();

        const channelID = "1227916697101406230";
        const aChannel = await role.guild.channels.cache.get(channelID);

        const embed = new Discord.EmbedBuilder()
          .setTitle("Rol eliminado")
          .setColor("Red")
          .setImage(
            "https://lh3.googleusercontent.com/pw/AP1GczO_r8-5zixOT9bdSPi4LQQNJFsnkuUjDD3Zzf-OlSF4CVb0os4_8nLYCJ7trWhGh4mjEspy6r_YS4uEGdRzmctzBJwx5OW29Da4LPHK1m0jBZca4F_WY9nOsq9oDIZ_4Magr7ahKmV3bYNFLZgBWOi6xg=w897-h897-s-no-gm?authuser=0"
          )
          .setThumbnail(
            "https://lh3.googleusercontent.com/pw/AP1GczPrPKKhBYRpZHmfa2Z97kO0G3RFNhixSbZtp4gyL7lhLqo6U_oio-eMNUD0X5vnfYcycNS9IpTf0KY76DQGEW8Xf9IACIuwKPsr3L2kODG2qblk-duzcqEsmchMfEH1vuGJKY5m8JzjbH7ypOJ8-iv1rw=w512-h512-s-no-gm?authuser=0"
          )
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
