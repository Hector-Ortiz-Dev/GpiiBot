const fs = require("node:fs");
const path = require("node:path");

function getJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".js"))
    .map((entry) => path.join(dirPath, entry.name));
}

function registerEvent(client, filePath) {
  const event = require(filePath);
  if (!event.name || typeof event.execute !== "function") {
    console.warn(`[EventLoader] Evento inválido ignorado: ${filePath}`);
    return;
  }

  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
}

function loadCoreEvents(client) {
  const coreEventsDir = path.join(__dirname, "events");
  for (const filePath of getJsFiles(coreEventsDir)) {
    registerEvent(client, filePath);
  }
}

function loadFeatures(client) {
  const featuresDir = path.join(__dirname, "..", "features");
  if (!fs.existsSync(featuresDir)) return;

  const featureEntries = fs
    .readdirSync(featuresDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory());

  for (const feature of featureEntries) {
    const featurePath = path.join(featuresDir, feature.name);

    // 1. Slash commands
    for (const filePath of getJsFiles(path.join(featurePath, "commands"))) {
      const command = require(filePath);
      if (!command.data || typeof command.execute !== "function") {
        console.warn(`[FeatureLoader] Slash command inválido: ${filePath}`);
        continue;
      }
      client.commands.set(command.data.name, command);
      client.commandArray.push(command.data.toJSON());
      console.log(`//////////  [${feature.name}] /${command.data.name}  //////////`);
    }

    // 2. Prefix commands
    for (const filePath of getJsFiles(path.join(featurePath, "prefix"))) {
      const commandName = path.parse(filePath).name.toLowerCase();
      const handler = require(filePath);
      client.prefixCommands.set(commandName, handler);
    }

    // 3. Component interactions (buttons, modals, selects)
    for (const filePath of getJsFiles(path.join(featurePath, "interactions"))) {
      const customId = path.parse(filePath).name;
      const handler = require(filePath);
      client.interactions.set(customId, handler);
    }

    // 4. Feature-specific events
    for (const filePath of getJsFiles(path.join(featurePath, "events"))) {
      registerEvent(client, filePath);
    }
  }
}

module.exports = { loadCoreEvents, loadFeatures };
