import 'dotenv/config';
import { definitions } from '../commands/index.js';
import { InstallGlobalCommands } from '../utils/discord.js';

const APP_ID = process.env.APP_ID;
if (!APP_ID) {
  throw new Error('APP_ID is not set. Add it to .env before registering commands.');
}

await InstallGlobalCommands(APP_ID, definitions);
