const {EmbedBuilder} = require('discord.js');
const assets = require('../../../../assets.json');

console.log(assets);

module.exports = async (message, client) => {
    try {
        const embed = new EmbedBuilder()
            .setTitle('Embed title')
            .setDescription('Descripcion')
            .setColor(assets.colors.main)
            .setImage(client.user.displayAvatarURL())
            .setThumbnail(client.user.displayAvatarURL())
            .setTimestamp(Date.now())
            .setAuthor({
                name: 'La ley',
                iconURL: 'https://lh3.googleusercontent.com/pw/AIL4fc_ObBeuu4SRF0Ysxst_Ykm9GgVurHnrqFp0LSLy8KL7sYJhSdkOlS1q2y82PE0wpRKWGet-DtsxBaWqTKoYUFBeDR5FU5wvyRgmrr8c0eaWsIT9Q0KJ6AslPMuLI7m0KroSSpevSOO7DiazaABJE2oS=w688-h688-s-no?authuser=0',
                url: 'https://discord.js.org'
            })
            .setFooter({ text: 'Desarrollado por MiinishBat', iconURL: message.author.displayAvatarURL() })
            .setURL('http://twitter.com/MiinishBat')
            .addFields(
                {
                    name: 'Field 1',
                    value: 'Field value 1',
                    inline: true
                },
                {
                    name: 'Field 2',
                    value: 'Field value 2',
                    inline: false
                }
            );

        message.channel.send({
            embeds: [embed]
        });
    } catch (error) {
        message.channel.send('Error al ejectuar el comando >gpiibot<\n' + error.message);
        console.log(error);
    }
};