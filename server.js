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
const messages = [];

async function publish(socket, message) {
  try {
    const trimmed = await history.append(message);
    messages.push(message);
    messages.splice(0, trimmed);
    io.emit('chat:message', message);
  } catch (err) {
    console.error('Could not persist message', err.code);
    socket.emit('chat:save_failed', { text: message.type === 'user' ? message.text : '' });
  }
}

const onlineUsers = new Map(); // socket.id -> { id, username, color, avatar, joinedAt }

// Keep the greeting out of the saved conversation.
const welcome = {
    id: 'sys-welcome',
    type: 'system',
    event: 'greeting',
    text: '👋 Welcome to Whisper Lite — Instant Public Chat! Share the link with friends to chat in real-time.',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    timestamp: Date.now()
};

io.on('connection', (socket) => {
  console.log(`[Connect] Socket connected: ${socket.id}`);

  // Send current message history to newly connected client
  socket.emit('chat:history', [welcome, ...messages]);
  socket.emit('users:online_count', onlineUsers.size);

  // User registers nickname on entrance
  socket.on('user:join', (userData) => {
    const username = (userData.username || 'Anonymous').trim().slice(0, 25);

    const userObj = {
      socketId: socket.id,
      away: userData.away === true,
      username,
      color: color(userData.color),
      avatar: avatar(userData.avatar),
      joinedAt: Date.now()
    };

    onlineUsers.set(socket.id, userObj);

    // Notify user of successful registration
    socket.emit('user:registered', userObj);

    // Broadcast updated user list to everyone
    io.emit('users:list', Array.from(onlineUsers.values()));
  });

  socket.on('user:away', away => {
    const user = onlineUsers.get(socket.id);
    if (!user || typeof away !== 'boolean' || away === user.away) return;
    user.away = away;
    io.emit('users:presence', { socketId: socket.id, away });
  });

  // Handle incoming chat message
  socket.on('chat:send', (data) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return; // Must be registered

    const text = (data.text || '').trim();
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

    if (!text && !image) return;

    const msgObj = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      type: 'user',
      socketId: socket.id,
      username: user.username,
      color: user.color,
      avatar: user.avatar,
      text: text.slice(0, 2000), // Max text length
      image: image,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };

    publish(socket, msgObj);
  });

  // Handle typing indicator
  socket.on('user:typing', (isTyping) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return;
    socket.broadcast.emit('user:typing_status', {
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
    const newName = (newProfile.username || oldName).trim().slice(0, 25);
    const newColor = color(newProfile.color || user.color);
    const newAvatar = avatar(newProfile.avatar || user.avatar);

    user.username = newName;
    user.color = newColor;
    user.avatar = newAvatar;
    onlineUsers.set(socket.id, user);

    socket.emit('user:registered', user);
    io.emit('users:list', Array.from(onlineUsers.values()));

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
    if (onlineUsers.delete(socket.id)) {
      io.emit('users:list', Array.from(onlineUsers.values()));
    }
    console.log(`[Disconnect] Socket disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;
history.restore().then(restored => {
  messages.push(...restored);
  server.listen(PORT, () => console.log('Whisper listening on', PORT));
}).catch(err => {
  console.error('Chat history unavailable. Check DATABASE_URL and database permissions.', err.code);
  process.exit(1);
});
