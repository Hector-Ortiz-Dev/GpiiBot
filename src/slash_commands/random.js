const {
    SlashCommandBuilder,
    EmbedBuilder
}
= require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('random')
        .setDescription('Elige un número aleatorio entre dos valores.')
        .addIntegerOption(option =>
            option.setName('minimo')
            .setDescription('Valor mínimo.')
            .setRequired(false))
        .addIntegerOption(option =>
            option.setName('maximo')
            .setDescription('Valor máximo.')
            .setRequired(false)),
    async execute(interaction) {
        try {
            let minimo = interaction.options.getInteger('minimo');
            let maximo = interaction.options.getInteger('maximo');

            console.log('>> Numeros ingresados');
            console.log(`Minimo: ${minimo}`);
            console.log(`Maximo: ${maximo}`);

            if (!minimo || !maximo) {
                minimo = 1;
                maximo = 1000;
                console.log('/n>> Numeros por defecto');
                console.log(`Minimo: ${minimo}`);
                console.log(`Maximo: ${maximo}`);
            }
            
            const numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
            console.log('>> Numero aleatorio');
            console.log(`Numero: ${numero}`);

            const embed = new EmbedBuilder()
                .setTitle('Número aleatorio')
                .setDescription(`GpiiBot ha elegido el número **${numero}** entre ${minimo} y ${maximo}.`)
                .setColor('#00ff00');
            interaction.reply({
                embeds: [embed]
            });
        } catch (error) {
            console.error(error);
            interaction.reply({
                content: 'Ocurrió un error al intentar elegir un número aleatorio.',
                ephemeral: true
            });
        }
    }
};