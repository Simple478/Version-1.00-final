# 🎟️ Discord Ticket Bot

A production-ready Discord bot for managing tickets with admin approval system.

## Features

- 👤 **User Commands**: View wallet, use tickets, history, leaderboard
- 🛡️ **Admin Commands**: Add/remove tickets, view pending, sync commands
- 🎟️ **Approval System**: Rich embeds with Approve/Reject buttons
- 💾 **SQLite Database**: Automatic database creation
- 💰 **USD Value**: Automatic ticket to USD conversion ($0.50 per ticket)

## Setup

1. Clone this repository
2. Run `npm install`
3. Create `.env` file with your Discord bot token
4. Run `npm start`

## Commands

### User Commands
- `/tickets` - View your wallet
- `/use-tickets <amount> <details>` - Submit ticket usage request
- `/history` - View transaction history
- `/leaderboard` - View top ticket holders

### Admin Commands
- `/add-ticket <user> <amount> [reason]` - Add tickets to user
- `/remove-ticket <user> <amount> [reason]` - Remove tickets from user
- `/set-admin-channel <channel>` - Set admin notification channel
- `/pending` - View all pending requests
- `/stats` - View bot statistics
- `/sync` - Refresh slash commands

## Deployment on Replit

1. Fork this repository
2. Create a new Repl and import from GitHub
3. Add `DISCORD_TOKEN` in Secrets
4. Click Run

## License

MIT
