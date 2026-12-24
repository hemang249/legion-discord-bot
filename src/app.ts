import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import {
  InteractionResponseType,
  InteractionType,
  verifyKeyMiddleware,
} from 'discord-interactions';
import { commandsByName, componentHandlers } from './commands/index.js';
import { ephemeralMessage, GENERIC_ERROR } from './utils/interactions.js';
import type { Interaction } from './types.js';

const app = express();
const PORT = process.env.PORT || 3000;

const PUBLIC_KEY = process.env.PUBLIC_KEY;
if (!PUBLIC_KEY) {
  throw new Error('PUBLIC_KEY is not set. Add it to .env before starting the bot.');
}

process.on('unhandledRejection', (reason) => {
  console.error('unhandled rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('uncaught exception:', err);
});

async function handleInteraction(interaction: Interaction, res: Response): Promise<void> {
  const { type, data } = interaction;

  if (type === InteractionType.PING) {
    res.send({ type: InteractionResponseType.PONG });
    return;
  }

  if (type === InteractionType.APPLICATION_COMMAND) {
    const command = data?.name ? commandsByName[data.name] : undefined;

    if (!command) {
      console.error(`unknown command: ${data?.name}`);
      res.status(400).json({ error: 'unknown command' });
      return;
    }

    res.send(await command.execute(interaction));
    return;
  }

  if (type === InteractionType.MESSAGE_COMPONENT) {
    const customId = data?.custom_id ?? '';
    const handler = componentHandlers.find((h) => customId.startsWith(h.prefix));

    if (!handler) {
      console.error(`unknown component: ${customId}`);
      res.status(400).json({ error: 'unknown component' });
      return;
    }

    res.send(await handler.handle(interaction));
    return;
  }

  console.error('unknown interaction type', type);
  res.status(400).json({ error: 'unknown interaction type' });
}

app.post(
  '/interactions',
  verifyKeyMiddleware(PUBLIC_KEY),
  async (req: Request, res: Response) => {
    const interaction = req.body as Interaction;
    try {
      await handleInteraction(interaction, res);
    } catch (err) {
      console.error(`interaction ${interaction.data?.name ?? interaction.data?.custom_id} failed:`, err);

      if (!res.headersSent) {
        res.send(ephemeralMessage(GENERIC_ERROR));
      }
    }
  },
);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('request failed:', err);
  if (!res.headersSent) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.listen(PORT, () => {
  console.log('Listening on port', PORT);
});
