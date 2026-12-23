import * as hello from './hello.js';
import * as tempInvite from './temp-invite.js';

const commands = [hello, tempInvite];

export const definitions = commands.map((command) => command.definition);

export const commandsByName = Object.fromEntries(
  commands.map((command) => [command.definition.name, command]),
);
