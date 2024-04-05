module.exports = async ( interaction ) => {
    interaction.update({
        content: interaction.user.username + ' está truste.',
        components: []
    });
};