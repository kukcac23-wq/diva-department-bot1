require('dotenv').config();
const { startVerificationBot } = require('./src/handlers/discordBot');
const { initializeLogger } = require('./src/utils/logger');
const { loadState } = require('./src/services/state');
const { bootstrap } = require('./src/handlers/startup');

async function main() {
  const logger = initializeLogger(process.env.BOT_NAME || 'GeneralBot');
  const state = await loadState();
  await bootstrap({ logger, state });
}

main().catch((error) => {
  console.error('Failed to start bot:', error);
  process.exit(1);
});
