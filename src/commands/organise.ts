import { DiscordRequest } from '../utils/discord.js';
import { getPollDates } from '../utils/dates.js';
import { channelMessage, getBooleanOption, getStringOption } from '../utils/interactions.js';
import type { Command, Interaction } from '../types.js';

const POLL_DAYS = 10;
const POLL_DURATION_HOURS = 24;
const POLL_LAYOUT_TYPE = 1;

export const definition: Command['definition'] = {
  name: 'organise',
  description: 'Create a poll to pick a date from the next 10 days',
  type: 1,
  options: [
    {
      type: 3,
      name: 'title',
      description: 'Title of the poll',
      required: true,
      max_length: 300,
    },
    {
      type: 5,
      name: 'skipclonkdays',
      description: 'Skip Tuesdays and Sundays',
      required: false,
    },
  ],
  integration_types: [0],
  contexts: [0],
};

export async function execute(interaction: Interaction) {
  const title = getStringOption(interaction, 'title') ?? '';
  const skipClonkDays = getBooleanOption(interaction, 'skipclonkdays') === true;
  const dates = getPollDates(POLL_DAYS, skipClonkDays);

  try {
    await DiscordRequest(`channels/${interaction.channel_id}/messages`, {
      method: 'POST',
      body: {
        poll: {
          question: { text: title },
          answers: dates.map((date) => ({ poll_media: { text: date } })),
          duration: POLL_DURATION_HOURS,
          allow_multiselect: true,
          layout_type: POLL_LAYOUT_TYPE,
        },
      },
    });
  } catch (err) {
    console.error('failed to create poll', err);
    return channelMessage(
      'Could not create the poll. Check that the bot can view and send messages in this channel.',
    );
  }

  return channelMessage(`Poll "${title}" created.`);
}
