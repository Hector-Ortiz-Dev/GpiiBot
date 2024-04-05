const {SlashCommandBuilder, ActionRowBuilder, ButtonBuilder} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('saludo')
        .setDescription('Saludo por parte del bot.'),
    execute ( interaction ) {
        const buttons = new ActionRowBuilder().addComponents(
            new ButtonBuilder({
                style: 1,
                emoji: '😃',
                custom_id: 'happy'
            }),
            new ButtonBuilder({
                style: 1,
                emoji: '😟',
                custom_id: 'sad'
            })
        )

        interaction.reply({
            content: 'Buen día ' + interaction.user.username + '!, ¿Cómo estás?',
            components: [buttons]
        });
    }
}