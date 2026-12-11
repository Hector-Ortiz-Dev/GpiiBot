const {
    SlashCommandBuilder,
    EmbedBuilder,
    ChatInputCommandInteraction
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('userinfo')
        .setDescription('Muestra información de un usuario.')
        .addUserOption(option =>
            option.setName('usuario')
            .setDescription('Usuario a buscar.')
            .setRequired(false)),
    async execute(interaction) {
        try {
            const user = interaction.options.getUser('usuario') || interaction.user;
            const member = await interaction.guild.members.fetch(user.id);
            let mem = await user.fetch({force: true});

            console.log(`Variable user: ${user}`);
            console.log(`Variable member: ${member}`);
            console.log(`Variable mem: ${mem}`);

            const embed = new EmbedBuilder()
                .setColor('#247cc8')
                .setAuthor({name: `${user.username}`, iconURL: `${user.displayAvatarURL({dynamic: true})}`})
                .setThumbnail(user.displayAvatarURL({dynamic: true}))
                .setTitle(`Información del usuario ${user.username}`)
                .addFields(
                    {name: 'ID', value: user.id, inline: true},
                    {name: 'Nombre de usuario', value: user.username, inline: true},
                    {name: 'Usuario', value: `<@${user.id}>`, inline: true},
                    {name: 'Bot', value: user.bot ? 'Sí' : 'No', inline: true},
                    {name: 'Rol más alto', value: member.roles.highest.id === interaction.guild.id ? 'Ninguno' : member.roles.highest.name, inline: true},
                    {name: 'Fecha de creación', value: user.createdAt.toLocaleDateString('es-ES', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'}), inline: true},
                    {name: 'Fecha de ingreso', value: member.joinedAt.toLocaleDateString('es-ES', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'}), inline: true},
                    {name: 'Roles', value: member.roles.cache.map(role => role.toString()).join(', '), inline: true}
                )

            interaction.reply({
                embeds: [embed]
            });
        } catch (error) {
            console.error(error);
            interaction.reply({
                content: 'Ocurrió un error al intentar obtener la información del usuario.',
                ephemeral: true
            });
        }
    }
};