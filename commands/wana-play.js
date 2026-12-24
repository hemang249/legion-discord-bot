import { InteractionResponseType } from 'discord-interactions';
import { DiscordRequest } from '../utils/discord.js';
import { channelMessage, getOption, getUserName } from '../utils/interactions.js';
import {
  NO,
  YES,
  createPoll,
  renderButtons,
  renderPoll,
  toggleVote,
} from '../utils/wana-play.js';

const EPHEMERAL = 64;

export const definition = {
  name: 'wana-play',
  description: 'Ask the server who wants to play, with Yes and No buttons',
  type: 1,
  options: [
    {
      type: 3,
      name: 'game',
      description: 'Game to ask about',
      required: true,
      max_length: 100,
    },
    {
      type: 3,
      name: 'when',
      description: 'When to play (optional, defaults to TBD)',
      required: false,
      max_length: 100,
    },
  ],
  integration_types: [0],
  contexts: [0],
};

export async function execute(interaction) {
  const game = getOption(interaction, 'game')?.trim() || undefined;
  const when = getOption(interaction, 'when')?.trim() || undefined;
  const poll = {
    game,
    when,
    createdBy: getUserName(interaction),
    createdAt: new Date().toISOString(),
    votes: {},
  };

  let message;
  try {
    const res = await DiscordRequest(`channels/${interaction.channel_id}/messages`, {
      method: 'POST',
      body: {
        content: renderPoll(poll),
        components: renderButtons(),
      },
    });
    message = await res.json();
  } catch (err) {
    console.error('failed to post wana-play poll', err);
    return channelMessage(
      'Could not post the poll. Check that the bot can view and send messages in this channel.',
    );
  }

  await createPoll(message.id, poll);

  return {
    type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
    data: { content: 'Poll posted.', flags: EPHEMERAL },
  };
}

export async function handleButton(interaction) {
  const choice = interaction.data.custom_id === 'wana-play:yes' ? YES : NO;
  const userId = interaction.member?.user?.id ?? interaction.user?.id;
  const name = getUserName(interaction);

  const poll = await toggleVote(interaction.message.id, userId, name, choice);

  if (!poll) {
    return {
      type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
      data: { content: 'This poll is no longer tracked.', flags: EPHEMERAL },
    };
  }

  return {
    type: InteractionResponseType.UPDATE_MESSAGE,
    data: { content: renderPoll(poll), components: renderButtons() },
  };
}
