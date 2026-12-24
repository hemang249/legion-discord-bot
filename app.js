import 'dotenv/config';
import express from 'express';
import {
  InteractionResponseType,
  InteractionType,
  verifyKeyMiddleware,
} from 'discord-interactions';
import { commandsByName, componentHandlers } from './commands/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.post('/interactions', verifyKeyMiddleware(process.env.PUBLIC_KEY), async function (req, res) {
  const { type, data } = req.body;

  if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
  }

  if (type === InteractionType.APPLICATION_COMMAND) {
    const command = commandsByName[data.name];

    if (!command) {
      console.error(`unknown command: ${data.name}`);
      return res.status(400).json({ error: 'unknown command' });
    }

    return res.send(await command.execute(req.body));
  }

  if (type === InteractionType.MESSAGE_COMPONENT) {
    const handler = componentHandlers.find((h) => data.custom_id.startsWith(h.prefix));

    if (!handler) {
      console.error(`unknown component: ${data.custom_id}`);
      return res.status(400).json({ error: 'unknown component' });
    }

    return res.send(await handler.handle(req.body));
  }

  console.error('unknown interaction type', type);
  return res.status(400).json({ error: 'unknown interaction type' });
});

app.listen(PORT, () => {
  console.log('Listening on port', PORT);
});
