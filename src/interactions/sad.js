module.exports = async ( interaction ) => {
    interaction.update({
        content: `<@${interaction.user.id}> está truste.`,
        components: []
    });
};