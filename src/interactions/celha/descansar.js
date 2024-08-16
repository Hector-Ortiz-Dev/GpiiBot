module.exports = async (interaction) => {
    try {
      interaction.update({
        content: interaction.user.username + " ha decidido recuperar sus energías!",
        components: [],
      });
    } catch (error) {
      console.log(error);
    }
  };
  