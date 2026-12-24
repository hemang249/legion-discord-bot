import { findGameIndex, updateGames } from '../utils/game-list.js';
import { channelMessage, getStringOption, getUserName } from '../utils/interactions.js';
import type { Command, Interaction } from '../types.js';

export const definition: Command['definition'] = {
  name: 'game-list-add',
  description: 'Add a game to the server game list',
  type: 1,
  options: [
    {
      type: 3,
      name: 'game',
      description: 'Name of the game',
      required: true,
      max_length: 100,
    },
    {
      type: 3,
      name: 'store_link',
      description: 'Store link for the game (optional)',
      required: false,
      max_length: 300,
    },
  ],
  integration_types: [0],
  contexts: [0],
};

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function execute(interaction: Interaction) {
  const name = getStringOption(interaction, 'game')?.trim();
  const storeLink = getStringOption(interaction, 'store_link')?.trim() || undefined;

  if (!name) {
    return channelMessage('Please provide a game name.');
  }

  if (storeLink && !isHttpUrl(storeLink)) {
    return channelMessage('The store link must be a valid http or https URL.');
  }

  const addedBy = getUserName(interaction);

  return updateGames((games) => {
    if (findGameIndex(games, name) !== -1) {
      return channelMessage(`"${name}" is already in the game list.`);
    }

    games.push({ name, ...(storeLink && { storeLink }), addedBy });
    return channelMessage(`Added "${name}" to the game list.`);
  });
}
