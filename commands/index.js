import * as hello from './hello.js';
import * as organise from './organise.js';
import * as tempInvite from './temp-invite.js';

const commands = [hello, organise, tempInvite];

export const definitions = commands.map((command) => command.definition);

export const commandsByName = Object.fromEntries(
  commands.map((command) => [command.definition.name, command]),
);
