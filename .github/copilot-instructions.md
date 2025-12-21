# Copilot instructions — GpiiBot

Purpose
- Small Discord bot written in Node.js using discord.js v14 and Mongoose.
- Main entry: `src/gpii_index.js` — registers slash commands, attaches event handlers, and starts the client.

How this repo is structured (big picture)
- `src/gpii_index.js`: bootstraps the bot, registers application (slash) commands via REST, and wires all event listeners.
- `src/slash_commands/`: modular slash commands. Each file must export `data` (SlashCommandBuilder) and `execute(interaction)`.
- `src/commands/`: legacy/prefix text commands. Each file is `module.exports = async (message) => {}` and is required by name.
- `src/interactions/`: handlers for button/customId interactions — filename must match `interaction.customId`.
- `src/events/`: helper handlers (e.g., `modLogs.js`) invoked from `gpii_index.js` for audit/logging flows.
- `src/canvasUtils.js`: image generation for welcome/leave cards.
- `src/Schemas/` and `src/guildConfig.js`: Mongoose models (guild and user data).

Runtime / developer workflow
- Node 18+ recommended. Dependencies: `discord.js`, `canvas`, `mongoose` (see `package.json`).
- The repo has no `start` script. Run locally with an env token:

```bash
export DISCORD_TOKEN=your_token_here
node src/gpii_index.js
```

- The app will also use `config.json` values if present (e.g., `prefix`, `mongodburl`). Prefer environment vars for tokens and production secrets.

Patterns & conventions to follow
- Prefix commands: `config.prefix` is `"gp"`. The message handler slices the first 2 chars (`slice(2)`), so command filenames must match the name after the prefix — e.g., `src/commands/bienvenida.js` handles message `gp bienvenida`.
- Slash commands: filename should match the slash command name in `data.setName(...)`. The boot sequence collects `command.data.toJSON()` for registration.
- Interaction handlers: `interaction.customId` is used directly to `require('./interactions/' + customId + '.js')`; file names must equal the customId.
- Dynamic requires: many modules are loaded with `require('./commands/' + command + '.js')` and `require('./slash_commands/' + commandName + '.js')`. Don't change these call sites without updating filenames.

Important integration points & gotchas
- Slash command registration uses a hard-coded application id in `src/gpii_index.js`:
  `Discord.Routes.applicationCommands("1129594807321370675")` — do not change this value without confirming the target application.
- There's a small path mismatch in `src/gpii_index.js` where `fs.readdirSync("src/slashcommands")` is used but requires from `./slash_commands/` (underscore). Prefer reading `src/slash_commands` when adding files; verify at runtime.
- `config.json` currently contains a token. Treat this as sensitive; prefer `DISCORD_TOKEN` env var and do not commit tokens.
- Database: `mongoose.connect(...)` uses `config.mongodburl`. Models expect specific fields (e.g., `GuildConfig` uses `guildId`, `welcomeChannelId`, `logChannelId`). Use these fields when querying/creating records.

Examples
- Add a prefix command: create `src/commands/ping.js` exporting `module.exports = async (message) => { message.reply('pong') }` and call `gp ping`.
- Add a slash command: create `src/slash_commands/ping.js` with `data: new SlashCommandBuilder().setName('ping')...` and export `async execute(interaction) { await interaction.reply('pong') }`.

Scope for Copilot edits
- Safe changes: small refactors, add tests, add missing `start` script in `package.json`, create new commands/slash commands, fix obvious typos in non-critical files.
- Risky changes to avoid without human review: changing the application id used for slash registration, moving secret handling without an agreed strategy, renaming dynamic loading directories.

Where to look first when debugging
- `src/gpii_index.js` for startup, registration and handler wiring.
- `src/events/modLogs.js` for audit-log related flows (uses `fetchAuditLogs`, may return undefined entries).
- `src/canvasUtils.js` when welcome/leave images fail.

If anything below is unclear, tell me which area (startup, commands, interactions, DB) and I will refine these instructions.
