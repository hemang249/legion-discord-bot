import { findGameIndex, updateGames } from '../utils/game-list.js';
import { channelMessage, getStringOption } from '../utils/interactions.js';
import type { Command, Interaction } from '../types.js';

export const definition: Command['definition'] = {
  name: 'game-list-remove',
  description: 'Remove a game from the server game list',
  type: 1,
  options: [
    {
      type: 3,
      name: 'game',
      description: 'Name of the game to remove',
      required: true,
      max_length: 100,
    },
  ],
  integration_types: [0],
  contexts: [0],
};

export async function execute(interaction: Interaction) {
  const name = getStringOption(interaction, 'game')?.trim();

  if (!name) {
    return channelMessage('Please provide a game name.');
  }

  return updateGames((games) => {
    const index = findGameIndex(games, name);

    if (index === -1) {
      return channelMessage(`"${name}" is not in the game list.`);
    }

    const [removed] = games.splice(index, 1);
    return channelMessage(`Removed "${removed.name}" from the game list.`);
  });
}
