module.exports = async (interaction) => {
    try {
      interaction.update({
        content: interaction.user.username + " ha decidido ir al este!",
        components: [],
      });
    } catch (error) {
      console.log(error);
    }
  };
  