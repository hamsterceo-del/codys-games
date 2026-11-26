// Telegram Game Bot – minimal, ohne Dependencies (Node >= 18)
// Start: node bot.js   (Config in .env: BOT_TOKEN, GAME_SHORT_NAME, GAME_URL)
const fs = require('fs');
const path = require('path');

function loadEnv() {
  const p = path.join(__dirname, '.env');
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
loadEnv();

const TOKEN = process.env.BOT_TOKEN;
const GAME = process.env.GAME_SHORT_NAME;
const GAME_URL = process.env.GAME_URL;
if (!TOKEN || !GAME || !GAME_URL) {
  console.error('Fehlt: BOT_TOKEN, GAME_SHORT_NAME und/oder GAME_URL in .env');
  process.exit(1);
}
const API = 'https://api.telegram.org/bot' + TOKEN + '/';

async function call(method, body) {
  const res = await fetch(API + method, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(method + ': ' + data.description);
  return data.result;
}

async function handle(u) {
  if (u.message && u.message.text) {
    const t = u.message.text.split('@')[0];
    if (t === '/start' || t === '/play') {
      await call('sendGame', { chat_id: u.message.chat.id, game_short_name: GAME });
    }
  }
  if (u.inline_query) {
    await call('answerInlineQuery', {
      inline_query_id: u.inline_query.id,
      results: [{ type: 'game', id: '1', game_short_name: GAME }],
      cache_time: 0,
    });
  }
  if (u.callback_query) {
    const q = u.callback_query;
    if (q.game_short_name === GAME) {
      await call('answerCallbackQuery', { callback_query_id: q.id, url: GAME_URL });
    } else {
      await call('answerCallbackQuery', { callback_query_id: q.id });
    }
  }
}

async function main() {
  const me = await call('getMe');
  console.log('Läuft als @' + me.username + ' – Spiel: ' + GAME);
  await call('setMyCommands', { commands: [{ command: 'play', description: 'Spiel starten' }] });
  let offset = 0;
  for (;;) {
    try {
      const updates = await call('getUpdates', {
        offset, timeout: 50,
        allowed_updates: ['message', 'inline_query', 'callback_query'],
      });
      for (const u of updates) {
        offset = u.update_id + 1;
        handle(u).catch(e => console.error('Update-Fehler:', e.message));
      }
    } catch (e) {
      console.error('Polling-Fehler:', e.message);
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}
main().catch(e => { console.error(e.message); process.exit(1); });
