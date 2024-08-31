module.exports = async ( interaction ) => {

    console.log(interaction);

    interaction.update({
        content: `<@${interaction.user.id}> se ve muy fresco!`,
        components: []
    });
};