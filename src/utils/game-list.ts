import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface Game {
  name: string;
  storeLink?: string;
  addedBy?: string;
}

// This file compiles to dist/utils/, and so does the source, so the data folder is two levels up.
const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'game-list.json');

// Serialises read-modify-write cycles so two adds or removes at once can't overwrite each other.
let queue: Promise<unknown> = Promise.resolve();

export async function loadGames(): Promise<Game[]> {
  let raw: string;
  try {
    raw = await readFile(DATA_FILE, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw err;
  }

  try {
    const parsed = JSON.parse(raw) as { games?: unknown } | null;
    return Array.isArray(parsed?.games) ? (parsed.games as Game[]) : [];
  } catch (err) {
    throw new Error(`${DATA_FILE} is not valid JSON: ${(err as Error).message}`);
  }
}

async function saveGames(games: Game[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${DATA_FILE}.tmp`;
  await writeFile(tmpFile, JSON.stringify({ games }, null, 2));
  await rename(tmpFile, DATA_FILE);
}

export function updateGames<T>(change: (games: Game[]) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const games = await loadGames();
    const result = await change(games);
    await saveGames(games);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

export function findGameIndex(games: Game[], name: string): number {
  const wanted = name.trim().toLowerCase();
  return games.findIndex((game) => game.name.toLowerCase() === wanted);
}
