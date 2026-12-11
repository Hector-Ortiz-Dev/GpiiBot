module.exports = async ( message ) => {
    const guild = message.guild;

    console.log(guild);
    try{
        (message.reply(guild.name + '\n' + 'Gpis: ' + guild.memberCount));
    }catch(error)
    {
        message.reply('Se ha producido un error.');
        (console.log(error));
    }
};