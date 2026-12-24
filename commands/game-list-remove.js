import { findGameIndex, loadGames, saveGames } from '../utils/game-list.js';
import { channelMessage, getOption } from '../utils/interactions.js';

export const definition = {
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

export async function execute(interaction) {
  const name = getOption(interaction, 'game')?.trim();

  if (!name) {
    return channelMessage('Please provide a game name.');
  }

  const games = await loadGames();
  const index = findGameIndex(games, name);

  if (index === -1) {
    return channelMessage(`"${name}" is not in the game list.`);
  }

  const [removed] = games.splice(index, 1);
  await saveGames(games);

  return channelMessage(`Removed "${removed.name}" from the game list.`);
}
