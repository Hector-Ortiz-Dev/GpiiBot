module.exports = async ( interaction ) => {
    interaction.update({
        content: interaction.user.username + ' se ve muy fresco!',
        components: []
    });
};