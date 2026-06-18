const { Client, GatewayIntentBits, REST, Routes, Collection } = require('discord.js');
const config = require('./config');
const { getDatabase } = require('./database');
const Logger = require('./utils/logger');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.commands = new Collection();
client.db = getDatabase();

// Load commands
const loadCommands = async () => {
  const commands = [];
  const commandFolders = ['user', 'admin'];
  
  for (const folder of commandFolders) {
    const folderPath = path.join(__dirname, 'commands', folder);
    if (!fs.existsSync(folderPath)) continue;
    
    const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
      const command = require(path.join(folderPath, file));
      if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
        commands.push(command.data.toJSON());
        Logger.info(`Loaded command: ${command.data.name}`);
      }
    }
  }
  
  return commands;
};

// Register slash commands
const registerCommands = async () => {
  try {
    const commands = await loadCommands();
    const rest = new REST({ version: '10' }).setToken(config.token);
    
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands }
    );
    
    Logger.info(`Registered ${commands.length} slash commands`);
  } catch (error) {
    Logger.error('Failed to register commands:', error);
  }
};

// Handle interactions
client.on('interactionCreate', async interaction => {
  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);
    if (!command) return;
    
    try {
      await command.execute(interaction);
    } catch (error) {
      Logger.error(`Error executing ${interaction.commandName}:`, error);
      await interaction.reply({
        content: '❌ An error occurred while executing this command.',
        ephemeral: true
      });
    }
  }
  
  if (interaction.isButton()) {
    const buttonHandler = require('./interactions/buttons');
    await buttonHandler.handle(interaction);
  }
});

// Ready event
client.once('ready', async () => {
  Logger.info(`Logged in as ${client.user.tag}`);
  await client.db.initialize();
  await registerCommands();
  Logger.info('Bot is ready!');
});

// Error handling
process.on('unhandledRejection', error => {
  Logger.error('Unhandled rejection:', error);
});

client.login(config.token);
