import 'dotenv/config';
import { definitions } from '../commands/index.js';
import { InstallGlobalCommands } from '../utils/discord.js';

InstallGlobalCommands(process.env.APP_ID, definitions);
