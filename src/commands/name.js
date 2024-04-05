module.exports = async ( message ) => {
    const user = message.mentions.users.first() || message.author;
    
    console.log(user);
    message.reply('Tu nombre de usuario es: ' + user.username);
};