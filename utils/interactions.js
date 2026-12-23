import { InteractionResponseType } from 'discord-interactions';

const ADMINISTRATOR = 0x8n;

export function channelMessage(content) {
  return {
    type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
    data: { content },
  };
}

export function getOption(interaction, name) {
  return interaction.data.options?.find((option) => option.name === name)?.value;
}

export function isAdmin(interaction) {
  const permissions = BigInt(interaction.member?.permissions ?? '0');
  return (permissions & ADMINISTRATOR) === ADMINISTRATOR;
}

export function getUserName(interaction) {
  const user = interaction.member?.user ?? interaction.user ?? {};
  return interaction.member?.nick ?? user.global_name ?? user.username ?? 'there';
}
