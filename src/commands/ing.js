module.exports = async ( message ) => {
    const m = await message.channel.send("Ping?");
    m.edit(`Pong! La latencia es de ${m.createdTimestamp - message.createdTimestamp}ms.`);
};