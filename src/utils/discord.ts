import 'dotenv/config';
import type { CommandDefinition } from '../types.js';

export async function DiscordRequest(
  endpoint: string,
  options: { method?: string; body?: unknown },
): Promise<Response> {
  const url = 'https://discord.com/api/v10/' + endpoint;
  const res = await fetch(url, {
    method: options.method,
    headers: {
      Authorization: `Bot ${process.env.DISCORD_TOKEN}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'User-Agent': 'DiscordBot (hello-bot, 1.0.0)',
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  if (!res.ok) {
    // Read as text first: error bodies are not always JSON.
    const body = await res.text().catch(() => '');
    throw new Error(`Discord API ${res.status} on ${endpoint}: ${body}`);
  }
  return res;
}

export async function InstallGlobalCommands(appId: string, commands: CommandDefinition[]): Promise<void> {
  const endpoint = `applications/${appId}/commands`;

  try {
    await DiscordRequest(endpoint, { method: 'PUT', body: commands });
  } catch (err) {
    console.error(err);
  }
}
