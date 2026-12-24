import { loadGames, type Game } from '../utils/game-list.js';
import { channelMessage } from '../utils/interactions.js';
import type { Command } from '../types.js';

const DISCORD_MESSAGE_LIMIT = 2000;

export const definition: Command['definition'] = {
  name: 'game-list',
  description: 'Show the server game list',
  type: 1,
  integration_types: [0],
  contexts: [0],
};

function formatGame(game: Game): string {
  const title = game.storeLink ? `[${game.name}](${game.storeLink})` : game.name;
  const addedBy = game.addedBy ? ` (added by ${game.addedBy})` : '';
  return `- ${title}${addedBy}`;
}

export async function execute() {
  const games = await loadGames();

  if (games.length === 0) {
    return channelMessage('The game list is empty. Add one with `/game-list-add`.');
  }

  const header = '**Game list**\n';
  const lines = games.map(formatGame);

  // Discord caps messages at 2000 characters, so drop trailing entries that would overflow.
  let content = header + lines.join('\n');
  if (content.length > DISCORD_MESSAGE_LIMIT) {
    const kept: string[] = [];
    let length = header.length;
    for (const line of lines) {
      const suffix = `\n- ...and ${games.length - kept.length - 1} more`;
      if (length + line.length + 1 + suffix.length > DISCORD_MESSAGE_LIMIT) break;
      kept.push(line);
      length += line.length + 1;
    }
    content = header + kept.join('\n') + `\n- ...and ${games.length - kept.length} more`;
  }

  return channelMessage(content);
}
