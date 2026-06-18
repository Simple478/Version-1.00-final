require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  databasePath: './data/tickets.db',
  
  ticketValue: 0.50,
  maxTicketsPerUse: 100,
  minTicketsPerUse: 0.5,
  
  colors: {
    success: 0x00ff00,
    error: 0xff0000,
    warning: 0xffaa00,
    info: 0x0099ff,
    pending: 0xffaa00,
    approved: 0x00ff00,
    rejected: 0xff0000
  },
  
  emojis: {
    ticket: '🎟️',
    success: '✅',
    error: '❌',
    warning: '⚠️',
    pending: '⏳',
    stats: '📊'
  }
};
