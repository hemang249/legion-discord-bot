import { channelMessage } from '../utils/interactions.js';
import type { Command } from '../types.js';

export const definition: Command['definition'] = {
  name: 'hello',
  description: 'Say hello',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
};

export function execute() {
  return channelMessage('Hello!');
}
