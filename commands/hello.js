import { channelMessage } from '../utils/interactions.js';

export const definition = {
  name: 'hello',
  description: 'Say hello',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
};

export function execute() {
  return channelMessage('Hello!');
}
