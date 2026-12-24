import type { InteractionResponseType } from 'discord-interactions';

export interface DiscordUser {
  id: string;
  username?: string;
  global_name?: string | null;
}

export interface InteractionOption {
  name: string;
  type: number;
  value?: string | number | boolean;
}

export interface Interaction {
  type: number;
  channel_id: string;
  data?: {
    name?: string;
    custom_id?: string;
    options?: InteractionOption[];
  };
  member?: {
    nick?: string | null;
    permissions?: string;
    user?: DiscordUser;
  };
  user?: DiscordUser;
  message?: { id: string };
}

export interface InteractionResponse {
  type: InteractionResponseType;
  data?: {
    content?: string;
    flags?: number;
    components?: unknown[];
  };
}

export interface CommandOption {
  type: number;
  name: string;
  description: string;
  required?: boolean;
  max_length?: number;
}

export interface CommandDefinition {
  name: string;
  description: string;
  type: number;
  options?: CommandOption[];
  default_member_permissions?: string;
  integration_types?: number[];
  contexts?: number[];
}

export interface Command {
  definition: CommandDefinition;
  execute: (interaction: Interaction) => Promise<InteractionResponse> | InteractionResponse;
}

export interface ComponentHandler {
  prefix: string;
  handle: (interaction: Interaction) => Promise<InteractionResponse>;
}
