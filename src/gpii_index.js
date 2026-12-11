require("dotenv").config();

const { createClient } = require("./core/client");
const { loadCoreEvents, loadFeatures } = require("./core/featureLoader");
const { deployCommands } = require("./core/deployCommands");

const token = process.env.DISCORD_TOKEN;
const client = createClient();

loadCoreEvents(client);
loadFeatures(client);

(async () => {
  await deployCommands(client.commandArray, token);
  await client.login(token);
})();
