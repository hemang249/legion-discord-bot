import * as gameList from './game-list.js';
import * as gameListAdd from './game-list-add.js';
import * as gameListRemove from './game-list-remove.js';
import * as hello from './hello.js';
import * as organise from './organise.js';
import * as tempInvite from './temp-invite.js';
import * as wanaPlay from './wana-play.js';
import type { Command, CommandDefinition, ComponentHandler } from '../types.js';

const commands: Command[] = [hello, organise, tempInvite, gameListAdd, gameListRemove, gameList, wanaPlay];

export const definitions: CommandDefinition[] = commands.map((command) => command.definition);

// Button and select handlers, matched by the prefix of their custom_id.
export const componentHandlers: ComponentHandler[] = [
  { prefix: 'wana-play:', handle: wanaPlay.handleButton },
];

export const commandsByName: Record<string, Command | undefined> = Object.fromEntries(
  commands.map((command) => [command.definition.name, command]),
);
