const {SlashCommandBuilder, ActionRowBuilder, ButtonBuilder} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Recibes un pong!.'),
    execute ( interaction ) {
        interaction.reply({
            content: `Ping?`,
        }).then( m => {
            m.edit(`Pong! La latencia es de ${m.createdTimestamp - interaction.createdTimestamp}ms.`);
        });
    }
}