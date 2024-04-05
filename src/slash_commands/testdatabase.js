const {SlashCommandBuilder, ActionRowBuilder, ButtonBuilder} = require('discord.js');

const testing = require('../Schemas/dbTest');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('testdatabase')
        .setDescription('Probar base de datos de testeo.'),
    async execute ( interaction ) {
        testing.findOne({ GuildID: interaction.guild.id, UserID: interaction.user.id }).then((data) => {
            console.log(data);
            if(!data){
                console.log('Registrando usuario en la base de datos.');
                testing.create({
                    GuildID: interaction.guild.id,
                    UserID: interaction.user.id
                });
                interaction.reply('Se ha registrado tu usuario en la base de datos.');
            } else{
                interaction.reply('Ya te has registrado en la base de datos.');
                console.log(data);
            }
        });
    }
};