const { createHash } = require('node:crypto');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  maxHttpBufferSize: 15 * 1024 * 1024,
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.get('/api/gifs', require('./gifs'));
app.use(express.static(path.join(__dirname, 'public')));

function avatar(value) {
  if (typeof value !== 'string') return '💬';
  if (value.length <= 24000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value)) return value;
  return value.length <= 16 && !value.startsWith('data:') ? value : '💬';
}

function color(value) {
  return typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value) ? value : '#6366f1';
}

const history = require('./history')(process.env.DATABASE_URL);
const invitations = new Map();
const sessions = new Map();
setInterval(() => {
  for (const [id,entry] of invitations) if (entry.until <= Date.now()) invitations.delete(id);
},60000).unref();

async function publish(socket, message, nonce, ack) {
  const room = socket.data.room;
  if (!room) return;
  try {
    const inserted = await history.append(message, room, nonce);
    if (inserted) io.to(room).emit('chat:message', message);
    if (ack) ack(true);
  } catch (err) {
    console.error('Could not persist message', err.code);
    if (ack) return ack(false);
    socket.emit('chat:save_failed', { text: message.type === 'user' ? message.text : '' });
  }
}

const onlineUsers = new Map(); // active connections by socket ID
const awayGrace = new Map(); // author ID -> timer, for message badges only
function roster() {
  const people = new Map();
  for (const user of onlineUsers.values()) {
    const other = people.get(user.authorId);
    if (!other || other.away || !user.away) people.set(user.authorId, user);
  }
  return [...people.values()];
}
function broadcastRoster() {
  const people = roster();
  for (const peer of sessions.values()) {
    const ids = peer.data.ids;
    if (!ids) continue;
    peer.emit('users:list',people.filter(u => ids.includes(u.authorId)),ids.filter(id => awayGrace.has(id)));
  }
}

async function inbox(socket) {
  const me = socket.data.me;
  const pairs = await history.list(me);
  socket.emit('dm:list', pairs.map(p => ({id:p.id, name:p.a === me ? p.name_b : p.name_a})));
  return pairs;
}

io.on('connection', (socket) => {
  console.log(`[Connect] Socket connected: ${socket.id}`);

  // Never broadcast or store the private installation token.
  const token = socket.handshake.auth?.installation;
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) || socket.handshake.auth.dm !== 1) {
    socket.disconnect(true);
    return;
  }
  const authorId = createHash('sha256').update(token).digest('hex');
  socket.data.me = authorId;
  sessions.set(socket.id, socket);
  socket.emit('user:identity', { authorId, now: Date.now() });
  const fail = () => socket.emit('dm:error');
  socket.on('dm:invite', () => {
    if (!onlineUsers.has(socket.id)) return;
    const code = require('node:crypto').randomBytes(12).toString('hex');
    invitations.set(authorId,{code,until:Date.now()+600000,user:onlineUsers.get(socket.id)});
    socket.emit('dm:code',code);
  });
  socket.on('dm:accept', async code => {
    const user = onlineUsers.get(socket.id);
    const invite = [...invitations.values()].find(v => v.code === code && v.until > Date.now());
    if (!user || !invite || invite.user.authorId === authorId) return fail();
    invitations.delete(invite.user.authorId);
    try {
      await history.pair(user, invite.user);
      for (const peer of sessions.values()) {
        if ([authorId,invite.user.authorId].includes(peer.data.me)) {
          peer.emit('dm:paired');
          inbox(peer).catch(fail);
        }
      }
    } catch { fail(); }
  });

  socket.on('room:ping', ack => {
    if (typeof ack === 'function') ack();
  });

  socket.on('dm:refresh', () => {
    if (onlineUsers.has(socket.id)) inbox(socket).catch(fail);
  });

  socket.on('theme:set', async (value, ack) => {
    const room = socket.data.room;
    if (!room || typeof ack !== 'function') return;
    const valid = typeof value === 'string' && value.length <= 2500000 &&
      (['', 'rgb(41, 50, 95)', 'rgb(23, 68, 65)', 'rgb(87, 47, 72)'].includes(value) ||
       /^data:image[/]jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(value));
    if (!valid) return ack(false);
    try {
      await history.setTheme(room, value);
      io.to(room).emit('theme:changed', value);
      ack(true);
    } catch { ack(false); }
  });

  socket.on('music:join', async () => {
    if (!socket.data.room) return;
    try {
      const { playback } = await history.settings(socket.data.room);
      if (playback) socket.emit('music:sync', playback);
    } catch { fail(); }
  });

  socket.on('music:sync', async data => {
    const { id, time, playing } = data || {};
    const room = socket.data.room;
    if (!room || typeof id !== 'string' || id.length > 80 ||
        !Number.isFinite(time) || time < 0 || typeof playing !== 'boolean') return;
    const state = { id, time, playing, updated: Date.now() };
    try {
      if (await history.setPlayback(room, state)) socket.to(room).emit('music:sync', state);
    } catch { fail(); }
  });

  // User registers nickname on entrance
  socket.once('user:join', async (userData) => {
    const username = String(userData?.username || 'Anonymous').trim().slice(0, 25);

    const userObj = {
      socketId: socket.id,
      authorId,
      away: userData?.away === true,
      username,
      color: color(userData?.color),
      avatar: avatar(userData?.avatar),
      joinedAt: Date.now()
    };

    clearTimeout(awayGrace.get(authorId));
    awayGrace.delete(authorId);
    onlineUsers.set(socket.id, userObj);

    // Notify user of successful registration
    socket.emit('user:registered', userObj);

    try {
      const pairs = await inbox(socket);
      const pair = pairs.find(p => p.id === socket.handshake.auth.room);
      if (!pair || !socket.connected) return;
      socket.data.ids = [pair.a,pair.b];
      await socket.join(pair.id);
      const rows = await history.read(pair.id,authorId);
      socket.data.room = pair.id;
      socket.emit('chat:history',rows);
      const settings = await history.settings(pair.id);
      socket.emit('theme:changed', settings.theme);
      if (settings.playback) socket.emit('music:sync', settings.playback);
      broadcastRoster();
    } catch { socket.emit('join:failed'); }
  });

  socket.on('user:away', away => {
    const user = onlineUsers.get(socket.id);
    if (!user || typeof away !== 'boolean' || away === user.away) return;
    user.away = away;
    broadcastRoster();
  });

  // Handle incoming chat message
  socket.on('chat:send', (data, ack) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return; // Must be registered

    if (!data || !socket.data.room) return;
    const text = String(data.text || '').trim();
    let image = null;
    if (typeof data.image === 'string') {
      const match = /^data:image\/(jpeg|png|gif|webp);base64,/.exec(data.image);
      if (match) {
        const payload = data.image.slice(match[0].length);
        // Photos are resized in the browser. GIFs retain the original animation.
        const maxBytes = (match[1] === 'gif' ? 10 : 4) * 1024 * 1024;
        if (Buffer.byteLength(payload, 'base64') <= maxBytes && /^[A-Za-z0-9+/]+={0,2}$/.test(payload)) {
          image = data.image;
        }
      }
    }

    let audio = null;
    if (data.audio && !image && typeof data.audio === 'string') {
      const limit = data.track ? 12 * 1024 * 1024 : 4 * 1024 * 1024;
      if (data.audio.length > limit ||
          !/^data:audio\/(webm|ogg|mp4|mpeg);base64,[A-Za-z0-9+/]+=*$/.test(data.audio)) {
        return socket.emit('chat:save_failed', { text });
      }
      audio = data.audio;
    }
    const audius = !image && !audio && typeof data.audius === 'string' &&
      /^[a-zA-Z0-9_-]{3,32}$/.test(data.audius) && typeof data.track === 'string' && data.track.trim()
      ? data.audius : null;
    if (!text && !image && !audio && !audius) return;

    const msgObj = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      type: 'user',
      socketId: socket.id,
      authorId,
      username: user.username,
      color: user.color,
      avatar: user.avatar,
      text: text.slice(0, 2000), // Max text length
      image: image,
      audio,
      audius,
      track: (audio || audius) && typeof data.track === 'string' ? data.track.slice(0, 120) : null,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };

    const nonce = typeof data.nonce === 'string' && /^[a-f0-9]{32}$/.test(data.nonce)
      ? data.nonce : null;
    publish(socket, msgObj, nonce, typeof ack === 'function' ? ack : null);
  });

  // Handle typing indicator
  socket.on('user:typing', (isTyping) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return;
    if (!socket.data.room) return;
    socket.to(socket.data.room).emit('user:typing_status', {
      socketId: socket.id,
      username: user.username,
      isTyping: !!isTyping
    });
  });

  // Update nickname / avatar / color
  socket.on('user:update_profile', (newProfile) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return;

    const oldName = user.username;
    if (!newProfile) return;
    const newName = String(newProfile.username || oldName).trim().slice(0, 25);
    const newColor = color(newProfile.color || user.color);
    const newAvatar = avatar(newProfile.avatar || user.avatar);

    user.username = newName;
    user.color = newColor;
    user.avatar = newAvatar;
    onlineUsers.set(socket.id, user);

    socket.emit('user:registered', user);
    broadcastRoster();

    if (oldName !== newName) {
      const sysMsg = {
        id: 'sys-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
        type: 'system',
        event: 'renamed', name: oldName, next: newName,
        text: `✏️ ${oldName} changed nickname to ${newName}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now()
      };
      publish(socket, sysMsg);
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    sessions.delete(socket.id);
    const user = onlineUsers.get(socket.id);
    if (!user) return;
    onlineUsers.delete(socket.id);
    // Legacy socket IDs cannot reconnect under the same identity.
    if (authorId !== socket.id && ![...onlineUsers.values()].some(u => u.authorId === authorId)) {
      const timer = setTimeout(() => {
        awayGrace.delete(authorId);
        broadcastRoster();
      }, 120000);
      awayGrace.set(authorId, timer);
    }
    broadcastRoster();
    console.log(`[Disconnect] Socket disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;
history.restore().then(() => {
  server.listen(PORT, () => console.log('Whisper listening on', PORT));
}).catch(err => {
  console.error('Chat history unavailable. Check DATABASE_URL and database permissions.', err.code);
  process.exit(1);
});
