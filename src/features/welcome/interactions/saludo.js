module.exports = async ( interaction ) => {
    try{
        console.log(interaction.message);
        interaction.reply({
            content: interaction.user.username + ' te da la bienvenida al servidor!',
            components: []
        });
    } catch (error){
        console.log(error);
    }
};