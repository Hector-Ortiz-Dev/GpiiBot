const {EmbedBuilder} = require('discord.js');
const assets = require('../../../../assets.json');

module.exports = async (message, client) => {
    try {
        const embed = new EmbedBuilder()
            .setColor(assets.colors.main)
            .setTitle('Titulo del Embed')
            .setURL('http://twitter.com/MiinishBat')
            .setAuthor({
                name: 'La ley',
                iconURL: client.user.displayAvatarURL(),
                url: 'https://discord.js.org'
            })
            .setDescription('Texto de ejemplo de la descripcion')
            .setThumbnail('https://lh3.googleusercontent.com/pw/AIL4fc8OMVxqOTHIiM1LAJXPXgxCRDCzhV6sJjRPtV6d-IhD_7jO1n9uWsm9hcbjku2-t-O_F1iXEsp_NIL87tPh1sbWbgKZxB8rau1UfZn_5M1DtXZ051NSbcA_S01NbH-yCEFnbO1yeVL8HT4Np6lKkcn5=w766-h766-s-no?authuser=0')
            .addFields(
                {
                    name: 'Field 1',
                    value: 'Field value 1',
                    inline: true
                },
                {
                    name: 'Field 2',
                    value: 'Field value 2',
                    inline: true
                },
                {
                    name: 'Field 3',
                    value: 'Field value 3',
                    inline: true
                },
                {
                    name: 'Field 4',
                    value: 'Field value 4',
                    inline: true
                }
            )
            .setImage('https://lh3.googleusercontent.com/pw/AIL4fc-hc3DemMWFFNLYWMNmrQIe3oMIo1TxgLNzC_v3IgYUsgdYQ7eO5wmX8Fn1mz8CguTBr6xkqAeZ5XGMppojclv_2gvO2oz-w_rXtdjvFJ51mAhfaLplKht0G6jOzTl_SZak_4FPWUKNLtjeZoJl7HWB=w912-h912-s-no?authuser=0')
            .setTimestamp()
            .setFooter({ text: 'Desarrollado por MiinishBat', iconURL: message.author.displayAvatarURL() });

        message.channel.send({
            embeds: [embed]
        });
    } catch (error) {
        message.channel.send('Error al ejectuar el comando >gpiibot<\n' + error.message);
        console.log(error);
    }
};