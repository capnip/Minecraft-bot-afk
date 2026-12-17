
const mineflayer = require('mineflayer');

function startBot() {
  const bot = mineflayer.createBot({
    host: process.env.MC_HOST,
    port: Number(process.env.MC_PORT || 25565),
    username: process.env.MC_USERNAME,
    auth: 'offline'
  });

  bot.on('login', () => console.log('Bot logged in!'));
  bot.on('spawn', () => console.log('AFK bot spawned!'));

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 15 seconds...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log(err.message));
}

startBot();
  
