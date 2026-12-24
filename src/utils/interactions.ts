import { InteractionResponseType } from 'discord-interactions';
import type { Interaction, InteractionResponse } from '../types.js';

const ADMINISTRATOR = 0x8n;
const EPHEMERAL_FLAG = 64;

export function channelMessage(content: string): InteractionResponse {
  return {
    type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
    data: { content },
  };
}

// Only the person who used the command sees this reply.
export function ephemeralMessage(content: string): InteractionResponse {
  return {
    type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
    data: { content, flags: EPHEMERAL_FLAG },
  };
}

export const GENERIC_ERROR = 'Something went wrong while running this. Please try again in a moment.';

function getOptionValue(interaction: Interaction, name: string): string | number | boolean | undefined {
  return interaction.data?.options?.find((option) => option.name === name)?.value;
}

export function getStringOption(interaction: Interaction, name: string): string | undefined {
  const value = getOptionValue(interaction, name);
  return typeof value === 'string' ? value : undefined;
}

export function getBooleanOption(interaction: Interaction, name: string): boolean | undefined {
  const value = getOptionValue(interaction, name);
  return typeof value === 'boolean' ? value : undefined;
}

export function isAdmin(interaction: Interaction): boolean {
  const permissions = BigInt(interaction.member?.permissions ?? '0');
  return (permissions & ADMINISTRATOR) === ADMINISTRATOR;
}

export function getUserName(interaction: Interaction): string {
  const user = interaction.member?.user ?? interaction.user;
  return interaction.member?.nick ?? user?.global_name ?? user?.username ?? 'there';
}
