const { Client, Collection, GatewayIntentBits } = require("discord.js");

function createClient() {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildModeration,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  client.commands = new Collection();
  client.prefixCommands = new Collection();
  client.interactions = new Collection();
  client.commandArray = [];

  return client;
}

module.exports = { createClient };
