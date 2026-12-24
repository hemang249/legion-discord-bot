# Legion Discord Bot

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
