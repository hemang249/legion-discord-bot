# Legion Discord Bot

I built this small discord bot for my community server to make it easier for us to organise and plan gaming sessions. It also helps us keep track of games that we like to play. You can see the full list of commands the bot supports below. Since the bot is designed to be lightweight, it simply stores the data in a .json file instead of complicating things by introducing databases which seem like an overkill for this sort of solution.

## Commands

### `/hello`

Replies with "Hello!" in the channel where it was typed.

### `/organise`

Creates a poll listing the next 10 days, for members to vote on which day works. Members can vote for more than one day. The poll stays open for 24 hours.

Options:
- `title` (required): the poll question.
- `skipclonkdays` (optional, default off): when on, Tuesdays and Sundays are left out of the poll.

### `/temp-invite`

Creates a temporary invite link to the server, valid for 6 hours. Only server admins can use it.

The reply is visible to everyone in the channel. Users who join through the link are removed when they go offline, unless they are given a role.

### `/game-list-add`

Adds a game to the server's game list. Game names are not added twice; a name that already exists (ignoring case) is rejected. The list is saved to `data/game-list.json`.

Options:
- `game` (required): the game's name.
- `store_link` (optional): a link to the game's store page. Must start with `http://` or `https://`.

### `/game-list-remove`

Removes a game from the game list. The name is matched ignoring case.

Options:
- `game` (required): the name of the game to remove.

### `/game-list`

Posts the game list in the channel as a bullet list. Games with a store link are shown as clickable links. Each game also shows who added it, when that was recorded. If the list is too long for one Discord message, the last entries are replaced with "...and N more".

### `/wana-play`

Posts a poll asking who wants to play a game, with Yes and No buttons. Each poll is independent: its votes are stored with its message, so an old poll keeps its own results.

Options:
- `game` (required): the game to ask about.
- `when` (optional): when to play. If left empty, the poll shows "TBD by poll later".

Members can click a button to vote. Clicking the same button again removes the vote, and clicking the other button switches it. The poll shows who voted for each answer. Votes are stored in `data/wana-play.json`.

## Running the bot

### Requirements

- Node.js 26 or newer
- A Discord application with a bot user, its token, and its public key
- A publicly reachable HTTPS URL for the interactions endpoint (Discord sends commands to it)

### Configuration

Copy `.env.sample` to `.env` and fill in the values:

| Variable | Description |
| --- | --- |
| `APP_ID` | Application ID, used when registering commands |
| `DISCORD_TOKEN` | Bot token |
| `PUBLIC_KEY` | Public key, used to verify that requests come from Discord |
| `PORT` | Optional. Port the server listens on. Defaults to `3000` in code |


### Install

```
npm install
```

### Type-check and build

```
npm run typecheck    # type-check only
npm run build        # compile src/ to dist/
```

### Register commands

Run this once, and again whenever a command's name or options change.

```
npm run register
```

### Run

Development (restarts on file changes):

```
npm run dev
```

Production build:

```
npm run build
npm start
```

### Interactions endpoint

In the Discord developer portal, set the application's **Interactions Endpoint URL** to `https://<your-domain>/interactions`. The server exposes that route and rejects requests whose signature does not match `PUBLIC_KEY`.

### Production with pm2

The bot runs under [pm2](https://pm2.keymetrics.io/) using `ecosystem.config.cjs`. Logs go to `logs/`.

```
npm ci                # full install: the build needs TypeScript (a devDependency)
npm run pm2:deploy    # build, then start or reload the bot
npm run pm2:status
npm run pm2:logs
npm run pm2:restart
npm run pm2:stop
```

To start the bot on boot (Ubuntu/systemd), run `pm2 startup systemd`, then run the `sudo` command it prints, then `pm2 save`.

### Data

Game list and poll data are stored as JSON files in `data/`.
