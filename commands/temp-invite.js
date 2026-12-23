import { DiscordRequest } from '../utils/discord.js';
import { channelMessage, getUserName, isAdmin } from '../utils/interactions.js';

export const definition = {
  name: 'temp-invite',
  description: 'Create a 6-hour temporary invite to this server (admins only)',
  type: 1,
  default_member_permissions: '8',
  integration_types: [0],
  contexts: [0],
};

async function createTempInvite(channelId) {
  const res = await DiscordRequest(`channels/${channelId}/invites`, {
    method: 'POST',
    body: {
      max_age: 6 * 60 * 60,
      max_uses: 0,
      temporary: true,
      unique: true,
    },
  });
  return res.json();
}

export async function execute(interaction) {
  if (!isAdmin(interaction)) {
    return channelMessage('Only server admins can use this command.');
  }

  const userName = getUserName(interaction);

  try {
    const invite = await createTempInvite(interaction.channel_id);
    return channelMessage(
      `Hi ${userName}, here is a Temporary Invite link you can share with your friends (valid for 6 hours): https://discord.gg/${invite.code}`,
    );
  } catch (err) {
    console.error('failed to create invite', err);
    return channelMessage(
      'Could not create the invite. Check that the bot has "Create Invite" permission in this channel.',
    );
  }
}
