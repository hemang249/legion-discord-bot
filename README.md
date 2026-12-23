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
