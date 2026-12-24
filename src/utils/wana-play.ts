import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ButtonStyleTypes, MessageComponentTypes } from 'discord-interactions';

export type Choice = 'yes' | 'no';

export interface Vote {
  choice: Choice;
  name: string;
}

export interface Poll {
  game?: string;
  when?: string;
  createdBy: string;
  createdAt: string;
  votes: Record<string, Vote>;
}

// This file compiles to dist/utils/, and so does the source, so the data folder is two levels up.
const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'wana-play.json');
const MAX_NAMES_SHOWN = 20;

export const YES: Choice = 'yes';
export const NO: Choice = 'no';

// Serialises read-modify-write cycles so two clicks at once can't overwrite each other's vote.
let queue: Promise<unknown> = Promise.resolve();
export function withPollLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
}

async function loadPolls(): Promise<Record<string, Poll>> {
  let raw: string;
  try {
    raw = await readFile(DATA_FILE, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return {};
    throw err;
  }

  try {
    const parsed = JSON.parse(raw) as { polls?: Record<string, Poll> } | null;
    return parsed?.polls ?? {};
  } catch (err) {
    throw new Error(`${DATA_FILE} is not valid JSON: ${(err as Error).message}`);
  }
}

async function savePolls(polls: Record<string, Poll>): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${DATA_FILE}.tmp`;
  await writeFile(tmpFile, JSON.stringify({ polls }, null, 2));
  await rename(tmpFile, DATA_FILE);
}

export async function createPoll(messageId: string, poll: Poll): Promise<void> {
  await withPollLock(async () => {
    const polls = await loadPolls();
    polls[messageId] = poll;
    await savePolls(polls);
  });
}

export function toggleVote(
  messageId: string,
  userId: string,
  name: string,
  choice: Choice,
): Promise<Poll | null> {
  return withPollLock(async () => {
    const polls = await loadPolls();
    const poll = polls[messageId];
    if (!poll) return null;

    const existing = poll.votes[userId];
    if (existing?.choice === choice) {
      delete poll.votes[userId];
    } else {
      poll.votes[userId] = { choice, name };
    }

    await savePolls(polls);
    return poll;
  });
}

function formatNames(poll: Poll, choice: Choice): string {
  const names = Object.values(poll.votes)
    .filter((vote) => vote.choice === choice)
    .map((vote) => vote.name);

  if (names.length === 0) return '—';
  const shown = names.slice(0, MAX_NAMES_SHOWN).join(', ');
  const extra = names.length - MAX_NAMES_SHOWN;
  return extra > 0 ? `${shown} and ${extra} more` : shown;
}

function countVotes(poll: Poll, choice: Choice): number {
  return Object.values(poll.votes).filter((vote) => vote.choice === choice).length;
}

export function renderPoll(poll: Poll): string {
  const question = poll.game ? `Wanna play **${poll.game}**? 🎮` : 'Wanna play? 🎮';
  return [
    question,
    `When: ${poll.when || 'TBD by poll later'}`,
    `Asked by ${poll.createdBy}`,
    '',
    `✅ Yes (${countVotes(poll, YES)}): ${formatNames(poll, YES)}`,
    `❌ No (${countVotes(poll, NO)}): ${formatNames(poll, NO)}`,
  ].join('\n');
}

export function renderButtons(): unknown[] {
  return [
    {
      type: MessageComponentTypes.ACTION_ROW,
      components: [
        {
          type: MessageComponentTypes.BUTTON,
          style: ButtonStyleTypes.SUCCESS,
          label: 'Yes',
          custom_id: 'wana-play:yes',
        },
        {
          type: MessageComponentTypes.BUTTON,
          style: ButtonStyleTypes.DANGER,
          label: 'No',
          custom_id: 'wana-play:no',
        },
      ],
    },
  ];
}
