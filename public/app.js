(function() {
  'use strict';

  const labels = {
    sharedTheme: ['Для обоих','Both of us','双方','雙方'],
    personalTheme: ['Только для меня','Just me','仅自己','只有我'],
    soloSong: ['Открыть MP3 для себя','Play private MP3','本地播放 MP3','本機播放 MP3'],
    voice: ['Записать голосовое', 'Record voice message', '录制语音', '錄製語音訊息'],
    music: ['Музыка', 'Music', '音乐', '音樂'],
    theme: ['Фон чата', 'Chat background', '聊天背景', '聊天背景'],
    resetTheme: ['Сбросить', 'Reset', '重置', '重設'],
    stop: ['Стоп', 'Stop', '停止', '停止'],
    together: ['Слушать вместе', 'Listen together', '一起听', '一起聽'],
    uploadSong: ['Поделиться MP3 · 8 МБ', 'Share MP3 · 8 MB', '分享 MP3 · 8 MB', '分享 MP3 · 8 MB'],
    micError: ['Закройте плавающие окна и разрешите микрофон в браузере.', 'Close floating bubbles and overlays, then allow microphone access in your browser.', '请关闭悬浮窗并允许浏览器使用麦克风。', '請關閉浮動視窗，並允許瀏覽器使用麥克風。'],
    retryMic: ['Повторить','Retry','重试','再試一次'],
    chooseVoice: ['Аудиозапись · 3 МБ','Choose recording · 3 MB','选择录音 · 3 MB','選擇錄音 · 3 MB'],
    discover: ['Поиск Audius или ссылка YouTube / Spotify','Search Audius or paste YouTube / Spotify link','搜索 Audius 或粘贴 YouTube / Spotify 链接','搜尋 Audius 或貼上 YouTube / Spotify 連結'],
    searchMusic: ['Найти','Search','搜索','搜尋'],
    shareTrack: ['Добавить в чат','Share in chat','分享到聊天','分享至聊天'],
    noMusic: ['Нет доступных треков','No playable tracks found','没有可播放的歌曲','沒有可播放的歌曲'],
    unavailable: ['Не удалось открыть музыку','Could not load music','无法加载音乐','無法載入音樂'],
    mediaError: ['Проверьте формат, размер и подключение.', 'Check the file type, size and connection.', '请检查文件格式、大小和网络。', '請檢查檔案格式、大小及網路。'],
    toZhTw: ['Перевод на традиционный китайский (Тайвань)', 'Translate to Traditional Chinese (Taiwan)', '翻译成繁体中文（台湾）', '翻譯成繁體中文（台灣）'],
    inbox: ['‹ Чаты','‹ Chats','‹ 消息', "‹ 聊天"],
    dmHelp: ['Передайте код другу лично. Он действует 10 минут и только один раз. Доступ привязан к этому браузеру или приложению.', 'Share your single-use code privately. It expires in 10 minutes. Chats are tied to this browser or app.', '请私下分享一次性邀请码，10 分钟内有效。聊天绑定当前浏览器或应用。', "請私下分享一次性邀請碼。邀請碼在 10 分鐘內有效。聊天記錄與此瀏覽器或應用程式綁定。"],
    invite: ['Создать код','Create invite code','生成邀请码', "產生邀請碼"],
    code: ['Код друга','Friend’s invite code','好友邀请码', "好友的邀請碼"],
    add: ['Добавить','Add','添加', "新增"],
    dmError: ['Не удалось подключиться. Проверьте код.', 'Could not connect. Check the code and try again.', '连接失败，请检查邀请码。', "無法連線。請確認邀請碼後再試一次。"],
    photo: ['Загрузить фото', 'Upload photo', '上传照片', "上傳照片"],
    archive: ['Хранить до 300 текстовых сообщений в этом браузере. Отключение удалит копию.', 'Keep up to 300 text messages in this browser. Turn off and save to erase the copy.', '在此浏览器保存最多 300 条文字消息。关闭并保存即可删除本地副本。', "在此瀏覽器保留最多 300 則文字訊息。關閉並儲存即可清除本機副本。"],
    saveFailed: ['Сообщение не сохранено. Отправьте ещё раз.', 'Message could not be saved. Please resend.', '消息未保存，请重新发送。', "無法儲存訊息，請重新傳送。"],
    storageError: ['Не удалось сохранить историю', 'Could not save local history', '无法保存本地记录', "無法儲存本機記錄"],
    uploadGif: ['Загрузить GIF (до 10 МБ)', 'Upload GIF (up to 10 MB)', '上传动图（最大 10 MB）', "上傳 GIF（最多 10 MB）"],
    findGif: ['Поиск GIF', 'Search GIFs', '搜索动图', "搜尋 GIF"],
    gifBusy: ['Поиск…', 'Searching…', '搜索中…', "搜尋中…"],
    gifEmpty: ['Нет GIF. Попробуйте другой запрос.', 'No GIFs found. Try another search.', '没有动图，请换个关键词。', "找不到 GIF，請試試其他關鍵字。"],
    gifError: ['Не удалось загрузить GIF. Попробуйте ещё раз.', 'Could not load GIFs. Try again.', '动图加载失败，请重试。', "無法載入 GIF，請再試一次。"],
    reconnecting: ['Подключение…','Connecting…','正在连接…','連線中…'],
    queued: ['Ожидают отправки','Waiting to send','等待发送','等待傳送'],
    retrySend: ['Повторная отправка…','Retrying delivery…','正在重试发送…','正在重試傳送…'],
    badFile: ['Не удалось открыть изображение', 'Unable to open image', '无法打开图片', "無法開啟圖片"],
  "title": [
    "Whisper — Личные сообщения",
    "Whisper — Direct messages",
    "Whisper — 私信", "Whisper — 私人訊息"
  ],
  "language": [
    "Язык интерфейса",
    "Interface language",
    "界面语言", "介面語言"
  ],
  "welcome": [
    "Добро пожаловать!",
    "Welcome!",
    "欢迎！", "歡迎！"
  ],
  "intro": [
    "Выберите ваш никнейм и аватар, чтобы начать переписку без регистрации.",
    "Choose a nickname and avatar to join without signing up.",
    "选择昵称和头像，无需注册即可加入聊天。", "選擇暱稱和頭像，無須註冊即可開始聊天。"
  ],
  "nickname": [
    "Ваш Никнейм",
    "Nickname",
    "昵称", "暱稱"
  ],
  "example": [
    "Например: CyberNinja",
    "Example: CyberNinja",
    "例如：小星星", "例如：小星星"
  ],
  "generate": [
    "Сгенерировать случайный ник",
    "Generate a nickname",
    "生成随机昵称", "產生隨機暱稱"
  ],
  "random": [
    "🎲 Случайный",
    "🎲 Random",
    "🎲 随机", "🎲 隨機"
  ],
  "avatar": [
    "Выберите Аватар-Иконку",
    "Choose an avatar",
    "选择头像", "選擇頭像"
  ],
  "color": [
    "Цвет Аватара",
    "Avatar color",
    "头像颜色", "頭像顏色"
  ],
  "enter": [
    "Войти в Чат 🚀",
    "Join chat 🚀",
    "进入聊天 🚀", "開始聊天 🚀"
  ],
  "live": [
    "В СЕТИ",
    "LIVE",
    "在线", "上線中"
  ],
  "channel": [
    "Личные сообщения",
    "Direct messages",
    "私信", "私人訊息"
  ],
  "translate": [
    "Автоперевод новых сообщений",
    "Auto-translate new messages",
    "自动翻译新消息", "自動翻譯新收到的訊息"
  ],
  "off": [
    "Перевод выключен",
    "Translation off",
    "关闭翻译", "關閉翻譯"
  ],
  "toEn": [
    "Перевод на английский",
    "Translate to English",
    "翻译成英语", "翻譯成英文"
  ],
  "toZh": [
    "Перевод на упрощённый китайский",
    "Translate to Simplified Chinese",
    "翻译成简体中文", "翻譯成簡體中文"
  ],
  "toRu": [
    "Перевод на русский",
    "Translate to Russian",
    "翻译成俄语", "翻譯成俄文"
  ],
  "sound": [
    "Звуковые уведомления",
    "Notification sounds",
    "提示音", "通知音效"
  ],
  "list": [
    "Список онлайн",
    "Online users",
    "在线用户", "線上使用者"
  ],
  "profile": [
    "Нажмите чтобы сменить ник",
    "Edit profile",
    "编辑个人资料", "編輯個人資料"
  ],
  "loading": [
    "Загрузка…",
    "Loading…",
    "加载中…", "載入中…"
  ],
  "someone": [
    "Кто-то печатает...",
    "Someone is typing…",
    "有人正在输入…", "有人正在輸入…"
  ],
  "preview": [
    "Attachment preview",
    "Image preview",
    "图片预览", "圖片預覽"
  ],
  "attach": [
    "Прикрепить изображение",
    "Attach image",
    "添加图片", "附加圖片"
  ],
  "emoji": [
    "Вставить эмодзи",
    "Insert emoji",
    "插入表情", "插入表情符號"
  ],
  "write": [
    "Напишите сообщение...",
    "Write a message…",
    "输入消息…", "輸入訊息…"
  ],
  "send": [
    "Отправить сообщение",
    "Send message",
    "发送消息", "傳送訊息"
  ],
  "online": [
    "Участники в сети",
    "Online",
    "在线成员", "線上成員"
  ],
  "edit": [
    "Редактирование профиля",
    "Edit profile",
    "编辑个人资料", "編輯個人資料"
  ],
  "hint": [
    "Вы можете сменить никнейм и стиль аватара в любое время.",
    "Change your nickname or avatar at any time.",
    "随时更改昵称或头像。", "隨時都可以變更暱稱或頭像。"
  ],
  "newName": [
    "Новый Никнейм",
    "New nickname",
    "新昵称", "新暱稱"
  ],
  "nameInput": [
    "Введите никнейм",
    "Enter nickname",
    "输入昵称", "輸入暱稱"
  ],
  "icon": [
    "Иконка Аватара",
    "Avatar",
    "头像", "頭像"
  ],
  "cancel": [
    "Отмена",
    "Cancel",
    "取消", "取消"
  ],
  "save": [
    "Сохранить",
    "Save",
    "保存", "儲存"
  ],
  "confirm": [
    "Отправлять текст новых входящих сообщений в MyMemory для перевода?",
    "Send new incoming messages to MyMemory for translation?",
    "将新收到的消息文本发送到 MyMemory 进行翻译吗？", "要將新收到的文字訊息傳送至 MyMemory 進行翻譯嗎？"
  ],
  "error": [
    "Перевод недоступен",
    "Translation unavailable",
    "翻译暂不可用", "目前無法翻譯"
  ],
  "you": [
    "(Вы)",
    "(You)",
    "（你）", "（你）"
  ],
  "image": [
    "Изображение",
    "Shared image",
    "分享的图片", "分享的圖片"
  ],
  away: ['АФК', 'AFK', '暂离', "暫時離開"],
  large: ['Фото до 25 МБ, GIF до 10 МБ.', 'Photos up to 25 MB, GIFs up to 10 MB.', '照片上限 25 MB，动图上限 10 MB。', "照片最多 25 MB，GIF 最多 10 MB。"],
  portraitLimit: ['Фото профиля до 15 МБ.', 'Profile photos up to 15 MB.', '头像上限 15 MB。', "個人頭像照片最多 15 MB。"],
  "typing": [
    "{name} печатает…",
    "{name} is typing…",
    "{name} 正在输入…", "{name} 正在輸入…"
  ],
  "greeting": [
    "👋 Добро пожаловать в Whisper! Поделитесь ссылкой с друзьями.",
    "👋 Welcome to Whisper! Share the link with friends.",
    "👋 欢迎来到 Whisper！把链接分享给朋友吧。", "👋 歡迎使用 Whisper！與好友分享連結吧。"
  ],
  "joined": [
    "✨ {name} в чате",
    "✨ {name} joined the chat",
    "✨ {name} 加入了聊天", "✨ {name} 加入了聊天"
  ],
  "left": [
    "👋 {name} покидает чат",
    "👋 {name} left the chat",
    "👋 {name} 离开了聊天", "👋 {name} 已離開聊天"
  ],
  "renamed": [
    "✏️ {name} меняет ник на {next}",
    "✏️ {name} changed their nickname to {next}",
    "✏️ {name} 将昵称改为 {next}", "✏️ {name} 將暱稱改為 {next}"
  ]
};
  const languages = ['ru', 'en', 'zh', 'zh-TW'];
  const browserLocale = new Intl.Locale(navigator.language);
  const browserLanguage = browserLocale.language === 'zh' &&
    (browserLocale.script === 'Hant' || ['TW', 'HK', 'MO'].includes(browserLocale.region))
    ? 'zh-TW' : browserLocale.language;
  let language = localStorage.getItem('whisper_ui') || browserLanguage;
  if (!languages.includes(language)) language = 'en';

  function t(key, values = {}) {
    return labels[key][languages.indexOf(language)].replace(/[{](name|next)[}]/g, (_, k) => values[k]);
  }

  function localize() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.querySelectorAll('.language').forEach(el => el.value = language);
    for (const attr of ['label', 'placeholder', 'title', 'alt', 'aria-label']) {
      document.querySelectorAll('[data-' + attr + ']').forEach(el => {
        const value = t(el.getAttribute('data-' + attr), el.dataset);
        if (attr === 'label') el.textContent = value;
        else el.setAttribute(attr, value);
      });
    }
  }
  document.querySelectorAll('.language').forEach(el => {
    el.onchange = () => {
      language = el.value;
      localStorage.setItem('whisper_ui', language);
      localize();
    };
  });
  localize();

  // --- Web Audio API sound effects ---
  let soundEnabled = true;
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playSendSound() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // Audio context blocked until interaction
    }
  }

  function playReceiveSound() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch (e) {}
  }

  // --- Random Nickname Generator ---
  const NICK_PREFIXES = ['Cyber', 'Neon', 'Solar', 'Shadow', 'Viper', 'Pixel', 'Alpha', 'Cosmic', 'Hyper', 'Zen', 'Astra', 'Quantum'];
  const NICK_NOUNS = ['Falcon', 'Wolf', 'Panda', 'Echo', 'Rider', 'Phoenix', 'Byte', 'Fox', 'Spark', 'Nexus', 'Blade', 'Vortex'];

  function generateRandomNick() {
    const p = NICK_PREFIXES[Math.floor(Math.random() * NICK_PREFIXES.length)];
    const n = NICK_NOUNS[Math.floor(Math.random() * NICK_NOUNS.length)];
    const num = Math.floor(Math.random() * 90 + 10);
    return `${p}${n}_${num}`;
  }

  // --- DOM Elements ---
  const nicknameModal = document.getElementById('nicknameModal');
  const nicknameForm = document.getElementById('nicknameForm');
  const modalNickname = document.getElementById('modalNickname');
  const btnRandomNick = document.getElementById('btnRandomNick');
  const avatarGrid = document.getElementById('avatarGrid');
  const colorPickerList = document.getElementById('colorPickerList');

  const appContainer = document.getElementById('appContainer');
  const btnEditProfile = document.getElementById('btnEditProfile');
  const userBadgeAvatar = document.getElementById('userBadgeAvatar');
  const userBadgeName = document.getElementById('userBadgeName');
  const btnToggleSound = document.getElementById('btnToggleSound');
  const soundIcon = document.getElementById('soundIcon');
  const btnToggleUsers = document.getElementById('btnToggleUsers');
  const onlineBadgeMobile = document.getElementById('onlineBadgeMobile');

  const messagesContainer = document.getElementById('messagesContainer');
  const messagesList = document.getElementById('messagesList');
  const typingBanner = document.getElementById('typingBanner');
  const typingText = document.getElementById('typingText');

  const chatForm = document.getElementById('chatForm');
  const messageInput = document.getElementById('messageInput');
  const btnAttachImage = document.getElementById('btnAttachImage');
  const imageInput = document.getElementById('imageInput');
  const attachmentPreview = document.getElementById('attachmentPreview');
  const previewImg = document.getElementById('previewImg');
  const btnRemoveAttachment = document.getElementById('btnRemoveAttachment');

  const btnToggleEmoji = document.getElementById('btnToggleEmoji');
  const emojiPicker = document.getElementById('emojiPicker');

  const usersSidebar = document.getElementById('usersSidebar');
  const usersList = document.getElementById('usersList');
  const onlineUsersCount = document.getElementById('onlineUsersCount');

  const profileModal = document.getElementById('profileModal');
  const editProfileForm = document.getElementById('editProfileForm');
  const editNickname = document.getElementById('editNickname');
  const editAvatarGrid = document.getElementById('editAvatarGrid');
  const editColorPickerList = document.getElementById('editColorPickerList');
  const btnCancelEdit = document.getElementById('btnCancelEdit');

  // State
  let currentUser = {
    username: '',
    avatar: '🚀',
    color: '#6366f1'
  };
  let attachedImageData = null;
  let typingTimeout = null;
  let isTypingSent = false;
  let socket = null;

  const archive = document.getElementById('archive');
  const room = new URLSearchParams(location.search).get('dm') || '';
  const byId = id => document.getElementById(id);
  const player = byId('player');
  const playlist = byId('playlist');
  const tracks = new Map();
  const preview = byId('previewVoice');
  let recorder, timer, draft;
  let activeTrack, remoteChange = false;

  function openPanel(id) {
    for (const panel of byId('extras').children) panel.hidden = panel.id !== id;
  }
  for (const [button, panel] of [['songs','musicPanel'], ['paint','themePanel']]) {
    byId(button).onclick = () => {
      if (!byId('voicePanel').hidden) return;
      openPanel(byId(panel).hidden ? panel : '');
    };
  }

  const themeKey = 'whisper_theme_' + room;
  function applyTheme(value) {
    if (value.startsWith('data:image/jpeg;base64,')) {
      messagesContainer.style.background = 'linear-gradient(#10122566,#10122566), url("' + value + '") center / cover';
    } else messagesContainer.style.background = value;
  }
  const scope = byId('themeScope');
  const scopeKey = themeKey + '_scope';
  let sharedTheme = '';
  scope.value = localStorage.getItem(scopeKey) || 'shared';
  function displayTheme() {
    const personal = localStorage.getItem(themeKey) || '';
    applyTheme(scope.value === 'personal' ? personal : sharedTheme || (localStorage.getItem(scopeKey) ? '' : personal));
  }
  scope.onchange = () => {
    localStorage.setItem(scopeKey, scope.value);
    displayTheme();
  };
  function saveTheme(value, target = scope.value) {
    if (target === 'personal') {
      try {
        localStorage.setItem(themeKey, value);
        displayTheme();
      } catch { alert(t('storageError')); }
      return;
    }
    if (!socket.connected) return ensureConnection();
    socket.timeout(12000).emit('theme:set', value, (error, saved) => {
      if (error || !saved) return alert(t('saveFailed'));
      localStorage.setItem(scopeKey, 'shared');
      displayTheme();
    });
  }
  if (room) displayTheme();
  byId('resetTheme').onclick = () => saveTheme('');
  document.querySelectorAll('.swatch').forEach(button => {
    button.onclick = () => saveTheme(button.style.backgroundColor);
  });
  byId('wallpaper').onclick = () => {
    byId('picture').dataset.scope = scope.value;
    byId('picture').click();
  };
  byId('picture').onchange = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try { saveTheme(await resize(file, false), event.target.dataset.scope); }
    catch { alert(t('badFile')); }
  };

  function sendAudio(blob, track) {
    const reader = new FileReader();
    reader.onload = () => {
      if (!socket.connected || !roomReady) return ensureConnection();
      socket.emit('chat:send', { audio: reader.result, track });
      if (!track) discardVoice();
    };
    reader.onerror = () => alert(t('mediaError'));
    reader.readAsDataURL(blob);
  }
  let roomReady = false;
  function discardVoice() {
    clearInterval(timer);
    if (recorder) {
      recorder.onstop = null;
      if (recorder.state !== 'inactive') recorder.stop();
      recorder.stream.getTracks().forEach(track => track.stop());
      recorder = null;
    }
    if (draft) URL.revokeObjectURL(preview.src);
    draft = null;
    preview.removeAttribute('src');
    preview.load();
    openPanel('');
  }
  byId('discard').onclick = discardVoice;
  window.addEventListener('pagehide', discardVoice);
  byId('finishVoice').onclick = () => {
    if (recorder?.state === 'recording') recorder.stop();
  };
  byId('sendVoice').onclick = () => {
    if (draft) sendAudio(draft);
  };
  byId('mic').onclick = async () => {
    if (recorder || draft) return;
    byId('mic').disabled = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      recorder = new MediaRecorder(stream, {audioBitsPerSecond:48000});
      const parts = [];
      recorder.ondataavailable = event => parts.push(event.data);
      recorder.onstop = () => {
        clearInterval(timer);
        stream.getTracks().forEach(track => track.stop());
        const type = recorder.mimeType.split(';')[0];
        draft = new Blob(parts, {type});
        recorder = null;
        if (!draft.size || draft.size > 3 * 1024 * 1024) {
          discardVoice();
          return alert(t('mediaError'));
        }
        preview.src = URL.createObjectURL(draft);
        preview.hidden = byId('sendVoice').hidden = false;
        byId('finishVoice').hidden = true;
      };
      recorder.start();
      openPanel('voicePanel');
      preview.hidden = byId('sendVoice').hidden = true;
      byId('finishVoice').hidden = false;
      const start = Date.now();
      byId('duration').textContent = '● 0:00';
      timer = setInterval(() => {
        const seconds = Math.floor((Date.now() - start) / 1000);
        byId('duration').textContent = '● ' + Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
        if (seconds >= 120) byId('finishVoice').click();
      }, 500);
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      discardVoice();
      openPanel('micHelp');
    } finally { byId('mic').disabled = false; }
  };

  byId('tryMic').onclick = () => byId('mic').click();
  byId('closeHelp').onclick = () => openPanel('');
  byId('chooseVoice').onclick = () => byId('voiceFile').click();
  byId('voiceFile').onchange = event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const type = /[.]m4a$/i.test(file.name) ? 'audio/mp4' : file.type;
    if (!file.size || file.size > 3 * 1024 * 1024 || !/^audio[/](mp4|mpeg|ogg|webm)$/.test(type)) {
      return alert(t('mediaError'));
    }
    draft = file.slice(0, file.size, type);
    preview.src = URL.createObjectURL(draft);
    byId('duration').textContent = '';
    preview.hidden = byId('sendVoice').hidden = false;
    byId('finishVoice').hidden = true;
    openPanel('voicePanel');
  };

  const results = byId('musicResults');
  function providerLink(text) {
    if (!text?.startsWith('https://')) return;
    const url = parseLink(text);
    if (!url) return;
    const parts = url.pathname.split('/');
    if (url.hostname === 'open.spotify.com' && ['track','album','playlist'].includes(parts[1]) &&
        /^[a-zA-Z0-9]{22}$/.test(parts[2] || '')) {
      return {name:'Spotify', src:'https://open.spotify.com/embed/' + parts[1] + '/' + parts[2],
        link:'https://open.spotify.com/' + parts[1] + '/' + parts[2]};
    }
    const video = url.hostname === 'youtu.be' ? parts[1] :
      ['music.youtube.com','www.youtube.com','youtube.com','m.youtube.com'].includes(url.hostname)
        ? url.searchParams.get('v') : '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(video || '')) {
      return {name:'YouTube', src:'https://www.youtube-nocookie.com/embed/' + video,
        link:'https://youtu.be/' + video};
    }
  }
  function parseLink(value) {
    try { return new URL(value); } catch { return null; }
  }
  function embedMusic(container, provider) {
    const frame = document.createElement('iframe');
    frame.src = provider.src;
    frame.title = provider.name;
    frame.allow = 'autoplay; encrypted-media; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    const link = document.createElement('a');
    link.href = provider.link;
    link.textContent = provider.name + ' ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    container.append(frame, link);
  }
  function shareButton(payload) {
    const button = document.createElement('button');
    button.dataset.label = 'shareTrack';
    button.textContent = t('shareTrack');
    button.onclick = () => {
      if (!socket.connected || !roomReady) return ensureConnection();
      socket.emit('chat:send', payload);
      results.replaceChildren();
      byId('queryMusic').value = '';
    };
    return button;
  }
  let searchVersion = 0;
  byId('discover').onsubmit = async event => {
    event.preventDefault();
    const query = byId('queryMusic').value.trim();
    const version = ++searchVersion;
    results.replaceChildren();
    if (!query) return;
    const provider = providerLink(query);
    if (provider) {
      embedMusic(results, provider);
      results.append(shareButton({text:provider.link}));
      return;
    }
    if (/^https?:/i.test(query)) {
      results.textContent = t('unavailable');
      return;
    }
    results.textContent = t('loading');
    try {
      const params = new URLSearchParams({query,limit:10});
      const response = await fetch('https://api.audius.co/v1/tracks/search?' + params, {referrerPolicy:'no-referrer'});
      if (!response.ok) throw Error();
      const {data} = await response.json();
      if (version !== searchVersion) return;
      results.replaceChildren();
      for (const song of data) {
        if (!song.is_streamable || song.is_stream_gated || !/^[a-zA-Z0-9_-]{3,32}$/.test(song.id)) continue;
        const row = document.createElement('div');
        const title = song.title + ' · ' + song.user.name;
        const link = document.createElement('a');
        link.href = 'https://audius.co' + song.permalink;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = title + ' ↗';
        const listen = document.createElement('audio');
        listen.controls = true;
        listen.preload = 'none';
        listen.src = audiusStream(song.id);
        listen.onplay = () => {
          listenPrivately();
          soloPlayer.pause();
          for (const other of results.querySelectorAll('audio')) if (other !== listen) other.pause();
        };
        row.append(link, listen, shareButton({audius:song.id, track:title}));
        results.append(row);
      }
      if (!results.childElementCount) results.textContent = t('noMusic');
    } catch {
      if (version === searchVersion) results.textContent = t('unavailable');
    }
  };
  function audiusStream(id) {
    return 'https://api.audius.co/v1/tracks/' + encodeURIComponent(id) + '/stream';
  }
  byId('uploadSong').onclick = () => byId('songFile').click();
  byId('songFile').onchange = event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!file.size || file.size > 8 * 1024 * 1024 || file.type !== 'audio/mpeg') return alert(t('mediaError'));
    sendAudio(file, file.name);
  };
  function addTrack(msg) {
    if (!msg.track || (!msg.audio && !msg.audius) || tracks.has(msg.id)) return;
    tracks.set(msg.id, msg.audius ? audiusStream(msg.audius) : msg.audio);
    playlist.add(new Option(msg.track, msg.id));
    if (!activeTrack) selectTrack(msg.id);
  }
  function rebuildPlaylist(history) {
    tracks.clear();
    playlist.replaceChildren();
    history.forEach(addTrack);
    if (!tracks.has(activeTrack)) {
      activeTrack = null;
      player.removeAttribute('src');
      player.load();
      if (playlist.length) selectTrack(playlist.options[0].value);
    } else playlist.value = activeTrack;
  }
  function selectTrack(id) {
    activeTrack = playlist.value = id;
    player.src = tracks.get(id);
  }
  function playTrack(id) {
    if (!tracks.has(id)) return;
    if (activeTrack !== id) selectTrack(id);
    player.play().catch(() => { byId('songs').textContent = '▶'; });
  }
  playlist.onchange = () => playTrack(playlist.value);
  player.onended = () => {
    const next = playlist.options[playlist.selectedIndex + 1];
    if (next) playTrack(next.value);
  };
  function sharePlayback() {
    if (!activeTrack || !byId('together').checked || remoteChange || !socket.connected) return;
    socket.emit('music:sync', {id:activeTrack,time:player.currentTime,playing:!player.paused});
  }
  player.onplay = () => { byId('songs').textContent = '♫'; sharePlayback(); };
  player.onpause = player.onseeked = sharePlayback;
  const musicKey = 'whisper_together_' + room;
  const together = byId('together');
  const soloPlayer = byId('soloPlayer');
  together.checked = localStorage.getItem(musicKey) === 'yes';
  together.onchange = () => {
    localStorage.setItem(musicKey, together.checked ? 'yes' : 'no');
    if (!together.checked) return;
    soloPlayer.pause();
    if (player.paused) socket.emit('music:join');
    else sharePlayback();
  };
  byId('soloSong').onclick = () => byId('localMp3').click();
  byId('localMp3').onchange = event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (soloPlayer.src) URL.revokeObjectURL(soloPlayer.src);
    soloPlayer.src = URL.createObjectURL(file);
    soloPlayer.hidden = false;
    soloPlayer.play().catch(() => alert(t('mediaError')));
  };
  function listenPrivately() {
    together.checked = false;
    together.onchange();
    player.pause();
  }
  soloPlayer.onplay = listenPrivately;
  player.addEventListener('play', () => {
    soloPlayer.pause();
    results.querySelectorAll('audio').forEach(audio => audio.pause());
  });
  function followPlayback({id,time,playing,updated}) {
    if (!byId('together').checked || !tracks.has(id)) return;
    remoteChange = true;
    if (activeTrack !== id) selectTrack(id);
    if (playing && updated) time += Math.max(0, Date.now() + serverOffset - updated) / 1000;
    if (Math.abs(player.currentTime - time) > 0.5) player.currentTime = time;
    if (playing) playTrack(id);
    else player.pause();
    setTimeout(() => { remoteChange = false; }, 450);
  }

  const archiveKey = 'whisper_dm_text_' + room;
  let recent = [];
  let saved = localStorage.getItem(archiveKey) !== null;
  if (saved) {
    try { recent = JSON.parse(localStorage.getItem(archiveKey)); }
    catch { recent = []; }
  }

  window.addEventListener('storage', event => {
    if ((event.key === archiveKey || event.key === null) && event.newValue === null) {
      saved = archive.checked = false;
      recent = [];
      document.querySelectorAll('.archived').forEach(el => el.remove());
    }
  });

  function record(batch) {
    const unique = new Map(recent.map(m => [m.id, m]));
    for (const {id, type, text, username, color, timestamp, authorId} of batch) {
      if (type === 'user' && text) unique.set(id, {id, type, text, username, color, timestamp, authorId, avatar: '💬'});
    }
    recent = [...unique.values()].slice(-300);
    if (saved) {
      try { localStorage.setItem(archiveKey, JSON.stringify(recent)); }
      catch { saved = false; alert(t('storageError')); }
    }
  }

  function gifUrl(text) {
    if (!text || /\s/.test(text)) return;
    try {
      const url = new URL(text);
      if (/^https:\/\/nekos\.best\/api\/v2\/[a-z]+\/[a-z0-9-]+\.gif$/i.test(text) ||
          /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/[a-f0-9]\/[a-f0-9]{2}\/[^/?#]+\.gif$/i.test(text)) return text;
      if (url.protocol !== 'https:' || !/^(?:(?:www|media\d*|i)\.)?giphy\.com$/.test(url.hostname)) return;
      const match = url.pathname.match(/^\/(?:gifs|stickers)\/(?:[^/]*-)?([a-zA-Z0-9]+)\/?$/)
        || url.pathname.match(/^\/media\/(?:[^/]+\/)?([a-zA-Z0-9]+)\/[^/]+\.gif$/);
      if (match) return 'https://media.giphy.com/media/' + match[1] + '/giphy.gif';
    } catch { return; }
  }

  function avatarMarkup(value) {
    return value.startsWith('data:image/jpeg;base64,')
      ? '<img class="portrait" alt="" src="' + escapeHTML(value) + '">' : escapeHTML(value);
  }

  async function resize(file, portrait) {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const { width, height } = bitmap;
    const side = Math.min(width, height);
    const scale = Math.min(1, 1280 / Math.max(width, height));
    canvas.width = portrait ? 96 : Math.max(1, Math.round(width * scale));
    canvas.height = portrait ? 96 : Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (portrait) ctx.drawImage(bitmap, (width-side)/2, (height-side)/2, side, side, 0, 0, 96, 96);
    else ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL('image/jpeg', 0.78);
  }

  for (const grid of [avatarGrid, editAvatarGrid]) {
    grid.previousElementSibling.onclick = () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;
        if (file.size > 15 * 1024 * 1024) return alert(t('portraitLimit'));
        try {
          const photo = await resize(file, true);
          showPhoto(grid, photo).click();
        } catch { alert(t('badFile')); }
      };
      input.click();
    };
  }

  function showPhoto(grid, photo) {
    grid.querySelector('.custom')?.remove();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'avatar-opt custom';
    btn.dataset.avatar = photo;
    btn.innerHTML = avatarMarkup(photo);
    grid.prepend(btn);
    return btn;
  }

  // --- Avatar & Color Selectors Handler ---
  function setupSelectorGrid(container, targetProp, callback) {
    container.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      container.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      callback(btn.dataset[targetProp]);
    };
  }

  setupSelectorGrid(avatarGrid, 'avatar', (val) => currentUser.avatar = val);
  setupSelectorGrid(colorPickerList, 'color', (val) => currentUser.color = val);

  // Randomize button click
  btnRandomNick.addEventListener('click', () => {
    modalNickname.value = generateRandomNick();
  });

  // --- Initialize App & Socket ---
  function init() {
    const saved = localStorage.getItem('whisper_user');
    if (saved) {
      try {
        currentUser = JSON.parse(saved);
      } catch (e) {}
    }

    if (currentUser.username) {
      nicknameModal.classList.remove('active');
      connectSocket();
    } else {
      modalNickname.value = generateRandomNick();
      nicknameModal.classList.add('active');
    }
  }

  // First time submit
  nicknameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = modalNickname.value.trim();
    if (!name) return;

    currentUser.username = name;
    localStorage.setItem('whisper_user', JSON.stringify(currentUser));
    nicknameModal.classList.remove('active');
    connectSocket();
  });

  let myId;
  let serverOffset = 0;
  const awayIds = new Set();
  function mine(message) {
    return message.authorId ? message.authorId === myId :
      !!message.socketId && message.socketId === socket.id;
  }
  function updateBadges(users, disconnected = []) {
    awayIds.clear();
    for (const id of disconnected) awayIds.add(id);
    for (const user of users) if (user.away) awayIds.add(user.authorId || user.socketId);
    for (const el of messagesList.querySelectorAll('.chat-afk')) {
      el.hidden = !awayIds.has(el.dataset.owner);
    }
  }

  // Connect to Socket.io backend
  let outbox = [];
  let draftKey, outboxKey, sending, retryTimer, joinTimer;
  let joined = false;
  function showConnection() {
    const status = byId('connectionStatus');
    const info = [];
    if (!joined) info.push(t('reconnecting'));
    if (retryTimer) info.push(t('retrySend'));
    if (outbox.length) info.push(t('queued') + ' · ' + outbox.length);
    status.textContent = info.join('  ');
    status.hidden = !info.length;
  }

  function saveSession(key, value) {
    try {
      if (value) sessionStorage.setItem(key, value);
      else sessionStorage.removeItem(key);
    } catch { /* Keep the live draft when browser storage is full. */ }
  }

  function ensureConnection() {
    showConnection();
    if (socket && !socket.connected) socket.connect();
  }

  function flushText() {
    showConnection();
    if (!outbox.length || sending || retryTimer || !roomReady || !socket.connected) return;
    const entry = outbox[0];
    const attempt = {};
    sending = attempt;
    socket.timeout(15000).emit('chat:send', entry, (error, saved) => {
      if (sending !== attempt) return;
      sending = null;
      if (error || !saved) {
        retryTimer = setTimeout(() => {
          retryTimer = null;
          flushText();
        }, 3000);
        showConnection();
        if (error && socket.connected) socket.disconnect().connect();
        return;
      }
      outbox.shift();
      saveSession(outboxKey, outbox.length ? JSON.stringify(outbox) : '');
      flushText();
    });
  }

  function connectSocket() {
    updateProfileBadge();
    let installation = localStorage.getItem('whisper_installation');
    if (!installation) {
      installation = Array.from(crypto.getRandomValues(new Uint8Array(32)),
        byte => byte.toString(16).padStart(2, '0')).join('');
      localStorage.setItem('whisper_installation', installation);
    }
    socket = io({ auth: { installation, dm: 1, room }, reconnectionDelayMax: 2500,
      timeout: 15000, tryAllTransports: true });
    showConnection();
    socket.on('disconnect', reason => {
      clearTimeout(joinTimer);
      sending = null;
      joined = roomReady = false;
      isTypingSent = false;
      showConnection();
      if (reason === 'io server disconnect') setTimeout(ensureConnection, 1500);
    });
    socket.on('join:failed', () => {
      if (!joined) setTimeout(() => {
        if (!joined && socket.connected) socket.disconnect().connect();
      }, 2500);
    });
    socket.on('theme:changed', value => {
      sharedTheme = value;
      displayTheme();
    });
    socket.on('music:sync', followPlayback);
    const contacts = document.getElementById('contacts');
    const output = document.getElementById('inviteCode');
    const error = document.getElementById('dmError');
    const input = document.getElementById('code');
    let authorized = false;
    document.getElementById('dmBack').onclick = () => location.replace('/');
    document.getElementById('invite').onclick = () => socket.emit('dm:invite');
    document.getElementById('accept').onsubmit = e => {
      e.preventDefault();
      socket.emit('dm:accept', input.value.trim().toLowerCase());
    };
    output.onclick = () => output.select();
    socket.on('dm:code', code => {
      output.hidden = false;
      output.value = code;
      output.select();
      error.textContent = '';
    });
    socket.on('dm:paired', () => {
      output.hidden = true;
      output.value = input.value = error.textContent = '';
    });
    socket.on('dm:error', () => { error.textContent = t('dmError'); });
    function showContacts(pairs, verified) {
      contacts.replaceChildren();
      for (const pair of pairs) {
        const button = document.createElement('button');
        button.textContent = pair.name + '  ›';
        button.onclick = () => location.replace('/?dm=' + pair.id);
        contacts.append(button);
        if (verified && room === pair.id) {
          authorized = true;
          document.querySelector('.chat-section').classList.remove('inbox-mode');
          document.getElementById('dmName').textContent = pair.name;
        }
      }
    }
    socket.on('dm:list', pairs => {
      showContacts(pairs, true);
      if (!room || !authorized) {
        joined = true;
        clearTimeout(joinTimer);
        showConnection();
      }
      try { localStorage.setItem('whisper_contacts_' + myId, JSON.stringify(pairs)); } catch {}
    });
    socket.on('user:identity', ({authorId, now}) => {
      myId = authorId;
      if (room && !draftKey) {
        draftKey = 'whisper_draft_' + authorId + '_' + room;
        outboxKey = 'whisper_outbox_' + authorId + '_' + room;
        try {
          messageInput.value = sessionStorage.getItem(draftKey) || '';
          const items = JSON.parse(sessionStorage.getItem(outboxKey) || '[]');
          if (Array.isArray(items)) outbox = items.filter(item =>
            item && typeof item.text === 'string' && /^[a-f0-9]{32}$/.test(item.nonce) &&
            Date.now() - item.created < 86400000);
        } catch { /* Session storage may be unavailable. */ }
        showConnection();
      }
      try {
        const cached = JSON.parse(localStorage.getItem('whisper_contacts_' + myId));
        if (Array.isArray(cached)) showContacts(cached, false);
      } catch {}
      serverOffset = now - Date.now();
      if (translation.value && !translationSince) {
        translationSince = now;
        localStorage.setItem('whisper_dm_since', String(now));
      }
    });

    let away = document.hidden;
    let idleTimer;
    function setAway(value) {
      if (away === value) return;
      away = value;
      if (socket.connected) socket.emit('user:away', away);
    }
    function activity() {
      clearTimeout(idleTimer);
      setAway(document.hidden);
      if (!document.hidden) idleTimer = setTimeout(() => setAway(true), 5 * 60 * 1000);
    }
    for (const event of ['visibilitychange', 'pointerdown', 'pointermove', 'keydown', 'wheel', 'input']) {
      document.addEventListener(event, activity, { passive: true, capture: true });
    }
    let checking = false;
    function resume() {
      if (document.hidden) return;
      activity();
      if (!socket.connected) socket.connect();
      else if (!checking) {
        // A suspended phone may report a connected socket after its transport expired.
        socket.emit('dm:refresh');
        const id = socket.id;
        checking = true;
        socket.timeout(5000).emit('room:ping', error => {
          checking = false;
          if (error && !document.hidden && socket.id === id) socket.disconnect().connect();
        });
      }
      retryTranslations();
    }
    window.addEventListener('pageshow', resume);
    window.addEventListener('pagehide', () => setAway(true));
    window.addEventListener('online', resume);
    window.addEventListener('focus', resume);
    messageInput.addEventListener('focus', resume);
    document.addEventListener('visibilitychange', resume);
    activity();

    socket.on('connect', () => {
      clearTimeout(joinTimer);
      joinTimer = setTimeout(() => {
        if (!joined && socket.connected) socket.disconnect().connect();
      }, 90000);
      socket.emit('user:join', { ...currentUser, away });
    });

    socket.on('user:registered', (userData) => {
      currentUser.username = userData.username;
      currentUser.color = userData.color;
      currentUser.avatar = userData.avatar;
      updateProfileBadge();
    });

    socket.on('chat:history', (history) => {
      if (!authorized) return;
      document.querySelector('.chat-section').classList.remove('inbox-mode');
      queue.length = 0;
      clearTimeout(joinTimer);
      joined = roomReady = true;
      flushText();
      rebuildPlaylist(history);
      messagesList.innerHTML = '';
      const present = new Set(history.map(m => m.id));
      if (saved) recent.filter(m => !present.has(m.id)).forEach(m => {
        renderMessage(m, false);
        messagesList.lastElementChild.classList.add('archived');
      });
      record(history);
      history.forEach(msg => renderMessage(msg, false));
      scrollToBottom();
    });

    socket.on('chat:save_failed', ({ text }) => {
      if (!messageInput.value) messageInput.value = text;
      alert(t('saveFailed'));
    });

    socket.on('chat:message', (msg) => {
      if (msg.track) addTrack(msg);
      record([msg]);
      renderMessage(msg);
      scrollToBottom();

      if (msg.type === 'user') {
        if (mine(msg)) {
          playSendSound();
        } else {
          playReceiveSound();
        }
      }
    });

    socket.on('users:list', (users, disconnected) => {
      updateBadges(users, disconnected);
      renderUsersList(users);
    });

    socket.on('users:online_count', (count) => {
      onlineUsersCount.textContent = count;
      onlineBadgeMobile.textContent = count;
    });

    socket.on('user:typing_status', (data) => {
      if (data.isTyping) {
        typingText.dataset.label = 'typing';
        typingText.dataset.name = data.username;
        typingText.textContent = t('typing', typingText.dataset);
        typingBanner.classList.remove('hidden');
      } else {
        typingBanner.classList.add('hidden');
      }
    });
  }

  function updateProfileBadge() {
    delete userBadgeName.dataset.label;
    userBadgeName.textContent = currentUser.username;
    userBadgeAvatar.innerHTML = avatarMarkup(currentUser.avatar);
    userBadgeAvatar.style.backgroundColor = currentUser.color;
  }

  // --- Render Messages ---
  // Only replay translations for messages received since the user opted in.
  let translationSince = Number(localStorage.getItem('whisper_dm_since')) || 0;
  const translations = new Map();
  const pending = new WeakMap();
  const queue = [];
  let running = 0;
  function drain() {
    while (running < 3 && queue.length) {
      const entry = queue.shift();
      const {message, version, text, id} = entry;
      if (!message.isConnected || version !== generation) continue;
      running++;
      translateIncoming(text, message, id).finally(() => {
        running--;
        drain();
      });
    }
  }
  function retryTranslations() {
    for (const el of messagesList.querySelectorAll('.translation[data-label="error"]')) {
      const job = pending.get(el.closest('.msg-user'));
      if (job && job.version === generation) {
        el.remove();
        queue.push(job);
      }
    }
    drain();
  }
  const translation = document.getElementById('translation');
  function restoreTranslation() {
    translation.value = localStorage.getItem('whisper_dm_translation') || '';
    translationSince = Number(localStorage.getItem('whisper_dm_since')) || 0;
  }
  restoreTranslation();
  window.addEventListener('pageshow', restoreTranslation);
  window.addEventListener('storage', event => {
    if (event.key !== 'whisper_dm_translation') return;
    generation++;
    translations.clear();
    queue.length = 0;
    restoreTranslation();
    messagesList.querySelectorAll('.translation').forEach(el => el.remove());
  });
  let generation = 0;
  const consent = byId('translationConsent');
  let requestedLanguage;
  translation.onchange = () => {
    requestedLanguage = translation.value;
    if (requestedLanguage && !localStorage.getItem('whisper_dm_translation')) {
      restoreTranslation();
      consent.returnValue = '';
      consent.showModal();
    } else saveTranslation();
  };
  consent.onclose = () => {
    if (consent.returnValue !== 'save') return;
    translation.value = requestedLanguage;
    saveTranslation();
  };
  function saveTranslation() {
    generation++;
    translationSince = translation.value ? (translationSince || Date.now() + serverOffset) : 0;
    localStorage.setItem('whisper_dm_since', String(translationSince));
    translations.clear();
    queue.length = 0;
    localStorage.setItem('whisper_dm_translation', translation.value);
    messagesList.querySelectorAll('.translation').forEach(el => el.remove());
  };

  async function translateIncoming(text, message, id) {
    const target = translation.value;
    if (!target || !text) return;
    // Detect the dominant script for the translation source language.
    const scores = [
      ['zh-CN', (text.match(/\p{Script=Han}/gu) || []).length],
      ['ru', (text.match(/\p{Script=Cyrillic}/gu) || []).length],
      ['en', (text.match(/[a-z]/gi) || []).length]
    ];
    const [source, count] = scores.sort((a, b) => b[1] - a[1])[0];
    if (!count || source === target) return;

    const version = generation;
    const result = document.createElement('div');
    result.className = 'translation';
    result.lang = target;
    message.querySelector('.msg-bubble').append(result);
    if (translations.has(id)) {
      result.textContent = translations.get(id);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      // MyMemory accepts up to 500 UTF-8 bytes per request.
      const chunks = text.match(/[\s\S]{1,125}/gu);
      const parts = [];
      for (const q of chunks) {
        if (version !== generation || !message.isConnected) return;
        const params = new URLSearchParams({ q, langpair: source + '|' + target });
        const response = await fetch('https://api.mymemory.translated.net/get?' + params,
          { signal: controller.signal, referrerPolicy: 'no-referrer' });
        const data = await response.json();
        if (!response.ok || Number(data.responseStatus) !== 200 ||
            !data.responseData?.translatedText || data.quotaFinished) throw Error();
        parts.push(data.responseData.translatedText);
      }
      if (version !== generation) return;
      result.textContent = parts.join(' ');
      translations.set(id, result.textContent);
      if (translations.size > 300) translations.delete(translations.keys().next().value);
    } catch {
      result.removeAttribute('lang');
      result.dataset.label = 'error';
      result.textContent = t('error');
    } finally { clearTimeout(timer); }
    const box = messagesContainer;
    if (box.scrollHeight - box.scrollTop - box.clientHeight < result.offsetHeight + 60) scrollToBottom();
  }

  function renderMessage(msg, live = true) {
    if (msg.type === 'system') {
      const sysEl = document.createElement('div');
      sysEl.className = 'msg-system';
      if (msg.event) {
        sysEl.dataset.label = msg.event;
        sysEl.dataset.name = msg.name || '';
        sysEl.dataset.next = msg.next || '';
        sysEl.textContent = t(msg.event, sysEl.dataset);
      } else sysEl.textContent = msg.text;
      messagesList.appendChild(sysEl);
      return;
    }

    const isSelf = mine(msg);
    const msgEl = document.createElement('div');
    msgEl.className = `msg-user ${isSelf ? 'msg-self' : ''}`;

    let imgHTML = '';
    if (msg.image) {
      imgHTML = `<img src="${escapeHTML(msg.image)}" class="msg-img" data-alt="image" alt="${t('image')}">`;
    }

    msgEl.innerHTML = `
      <div class="msg-avatar" style="background-color: ${msg.color}">${avatarMarkup(msg.avatar)}</div>
      <div class="msg-content">
        <div class="msg-header">
          <span class="msg-username" style="color: ${isSelf ? '#ffffff' : msg.color}">${escapeHTML(msg.username)}</span>
          <span class="msg-time">${msg.timestamp ? new Date(msg.timestamp).toTimeString().slice(0, 5) : escapeHTML(msg.time)}</span>
        </div>
        <div class="msg-bubble">
          ${msg.text ? escapeHTML(msg.text) : ''}
          ${imgHTML}
        </div>
      </div>
    `;

    const badge = document.createElement('span');
    badge.className = 'away-label chat-afk';
    badge.dataset.owner = msg.authorId || msg.socketId || '';
    badge.dataset.label = 'away';
    badge.textContent = t('away');
    badge.hidden = !awayIds.has(badge.dataset.owner);
    msgEl.querySelector('.msg-username').after(badge);

    const provider = providerLink(msg.text);
    if (provider) {
      const bubble = msgEl.querySelector('.msg-bubble');
      const button = document.createElement('button');
      button.textContent = '▶ ' + provider.name;
      button.onclick = () => {
        button.remove();
        embedMusic(bubble, provider);
      };
      bubble.append(button);
    }
    if (msg.audio || msg.audius) {
      const control = document.createElement(msg.track ? 'button' : 'audio');
      if (msg.track) {
        control.textContent = '♫ ' + msg.track;
        control.onclick = () => {
          openPanel('musicPanel');
          playTrack(msg.id);
        };
      } else {
        control.controls = true;
        control.preload = 'metadata';
        control.src = msg.audio;
      }
      msgEl.querySelector('.msg-bubble').append(control);
    }
    const gif = gifUrl(msg.text);
    if (gif) {
      const bubble = msgEl.querySelector('.msg-bubble');
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.loading = 'lazy';
      img.className = 'msg-img inline-gif';
      img.alt = 'GIF';
      img.onerror = () => img.replaceWith(document.createTextNode(msg.text));
      img.src = gif;
      bubble.replaceChildren(img);
      if (msg.image) bubble.insertAdjacentHTML('beforeend', imgHTML);
      if (gif.startsWith('https://upload.wikimedia.org/')) {
        const credit = document.createElement('a');
        credit.href = 'https://commons.wikimedia.org/wiki/File:' + gif.split('/').pop();
        credit.textContent = 'Wikimedia Commons ↗';
        credit.rel = 'noreferrer';
        credit.style.color = 'inherit';
        bubble.append(credit);
      }
    }
    messagesList.appendChild(msgEl);
    if (!provider && !gif && !isSelf && msg.text && translation.value &&
        (live || (translationSince && msg.timestamp >= translationSince))) {
      const job = {message: msgEl, text: msg.text, id: msg.id, version: generation};
      pending.set(msgEl, job);
      queue.push(job);
      drain();
    }
  }

  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, (m) => {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  // --- Users List Renderer ---
  function renderUsersList(users) {
    onlineUsersCount.textContent = users.length;
    onlineBadgeMobile.textContent = users.length;
    usersList.innerHTML = '';

    users.forEach(u => {
      const isYou = mine(u);
      const uEl = document.createElement('div');
      uEl.className = u.away ? 'user-item away' : 'user-item';
      uEl.innerHTML = `
        <div class="user-avatar-sm" style="background-color: ${u.color}">
          ${avatarMarkup(u.avatar)}
          <span class="online-dot"></span>
        </div>
        <span class="user-item-name">
          ${escapeHTML(u.username)} ${isYou ? '<span class="user-item-you" data-label="you">' + t('you') + '</span>' : ''}
        </span>
        ${u.away ? '<span class="away-label" data-label="away">' + t('away') + '</span>' : ''}
      `;
      usersList.appendChild(uEl);
    });
  }

  // --- Send Message Handling ---
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();

    if (!room || (!text && !attachedImageData)) return;
    if (attachedImageData) {
      if (!socket?.connected || !roomReady) return ensureConnection();
      socket.emit('chat:send', { text, image: attachedImageData });
    } else {
      const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)),
        byte => byte.toString(16).padStart(2, '0')).join('');
      outbox.push({ text, nonce, created: Date.now() });
      saveSession(outboxKey, JSON.stringify(outbox));
      ensureConnection();
      flushText();
    }
    messageInput.value = '';
    saveSession(draftKey, '');
    clearAttachment();
    stopTyping();
    messageInput.focus();
  });

  // Typing event listener
  messageInput.addEventListener('input', () => {
    if (draftKey) saveSession(draftKey, messageInput.value);
    if (!socket?.connected || !roomReady) return;
    if (!isTypingSent) {
      isTypingSent = true;
      socket.emit('user:typing', true);
    }
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(stopTyping, 2000);
  });

  // Send on Enter (Shift+Enter for new line)
  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      chatForm.dispatchEvent(new Event('submit'));
    }
  });

  function stopTyping() {
    if (isTypingSent && socket) {
      isTypingSent = false;
      socket.emit('user:typing', false);
    }
  }

  // --- Image Upload Handling ---
  btnAttachImage.addEventListener('click', () => {
    imageInput.accept = 'image/*';
    imageInput.click();
  });

  const gifButton = document.getElementById('btnGif');
  const gifPicker = document.getElementById('gifPicker');
  const gifSearch = document.getElementById('gifSearch');
  const gifResults = document.getElementById('gifResults');
  const gifStatus = document.getElementById('gifStatus');
  let searchTimer, searchRequest;
  async function findGifs(q, signal) {
    try {
      const response = await fetch('/api/gifs?q=' + encodeURIComponent(q), {signal});
      if (response.ok) {
        const items = await response.json();
        if (items.length) return items;
      }
    } catch (error) {
      if (signal.aborted) throw error;
    }
    // Commons can throttle shared hosting IPs. Retry through its public CORS endpoint.
    const params = new URLSearchParams({
      action:'query', generator:'search', gsrsearch:q + ' intitle:gif',
      gsrnamespace:'6', gsrlimit:'25', prop:'imageinfo', iiprop:'url|size|mime',
      format:'json', origin:'*'
    });
    const response = await fetch('https://commons.wikimedia.org/w/api.php?' + params,
      {signal, referrerPolicy:'no-referrer'});
    const data = await response.json();
    if (!response.ok || data.error) throw Error();
    return Object.values(data.query?.pages || {}).sort((a,b) => a.index - b.index)
      .map(page => page.imageinfo?.[0])
      .filter(info => info?.mime === 'image/gif' && info.duration > 0 &&
        info.size <= 10485760 && info.width <= 1920 && info.height <= 1920)
      .map(info => info.url.split('?')[0]).slice(0,18);
  }
  function searchGifs(delay = 0) {
    clearTimeout(searchTimer);
    searchRequest?.abort();
    const request = searchRequest = new AbortController();
    gifResults.replaceChildren();
    gifStatus.textContent = t('gifBusy');
    searchTimer = setTimeout(async () => {
      try {
        const q = gifSearch.value.trim() || 'happy';
        const urls = (await findGifs(q, request.signal)).map(gifUrl).filter(Boolean);
        if (request.signal.aborted) return;
        gifStatus.textContent = urls.length ? '' : t('gifEmpty');
        for (const url of urls) {
          const tile = document.createElement('button');
          tile.type = 'button';
          const image = new Image();
          image.referrerPolicy = 'no-referrer';
          image.loading = 'lazy';
          image.alt = q + ' GIF';
          image.onerror = () => {
            tile.remove();
            if (!request.signal.aborted && !gifResults.childElementCount) gifStatus.textContent = t('gifError');
          };
          image.src = url;
          tile.append(image);
          tile.onclick = () => {
            if (!socket?.connected || !roomReady) return ensureConnection();
            socket.emit('chat:send', {text:url});
            showGifs(false);
          };
          gifResults.append(tile);
        }
        gifResults.scrollTop = 0;
      } catch {
        if (!request.signal.aborted) gifStatus.textContent = t('gifError');
      }
    }, delay);
  }
  for (const [icon,tag] of Object.entries({'😂':'laugh','🥰':'hug','😢':'cry','😡':'angry','👋':'wave','💃':'dance','😮':'shocked'})) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = icon;
    chip.onclick = () => { gifSearch.value = tag; searchGifs(); };
    document.getElementById('gifTags').append(chip);
  }
  gifSearch.oninput = event => { if (!event.isComposing) searchGifs(450); };
  gifSearch.onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing) { gifSearch.blur(); searchGifs(); }
  };
  function showGifs(open) {
    gifPicker.classList.toggle('hidden', !open);
    if (open) searchGifs();
    else {
      clearTimeout(searchTimer);
      searchRequest?.abort();
      gifResults.replaceChildren();
    }
    gifButton.setAttribute('aria-expanded', String(open));
  }
  gifButton.onclick = () => showGifs(gifPicker.classList.contains('hidden'));
  document.getElementById('uploadGif').onclick = () => {
    showGifs(false);
    imageInput.accept = 'image/gif';
    imageInput.click();
  };
  document.addEventListener('click', event => {
    if (!gifPicker.contains(event.target) && event.target !== gifButton) showGifs(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') showGifs(false);
  });

  imageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      let data;
      const gif = file.type === 'image/gif';
      if (file.size > (gif ? 10 : 25) * 1024 * 1024) {
        clearAttachment();
        return alert(t('large'));
      }
      if (gif) {
        data = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      } else data = await resize(file, false);
      if (imageInput.files[0] !== file) return;
      attachedImageData = data;
      previewImg.src = data;
      attachmentPreview.classList.remove('hidden');
    } catch { alert(t('badFile')); }
  });

  btnRemoveAttachment.addEventListener('click', clearAttachment);

  function clearAttachment() {
    attachedImageData = null;
    imageInput.value = '';
    attachmentPreview.classList.add('hidden');
    previewImg.src = '';
  }

  // --- Emoji Picker ---
  btnToggleEmoji.addEventListener('click', () => {
    emojiPicker.classList.toggle('hidden');
  });

  const groups = [
    '😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😝 😜 🤪 🤨 🧐 🤓 😎 🥸 🥳 🤩 😏 😒 😞 😔 😟 😕 🙁 ☹️ 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤬 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🤗 🤔 🤭 🫢 🫣 🤫 🤥 😶 😐 😑 😬 🙄 😯 😦 😧 😮 😲 🥱 😴 🤤 😪 😵 🤐 🥴 🤢 🤮 🤧 😷 🤒 🤕 🤑 🤠 😈 👿 👹 🤡 💩 👻 💀 ☠️ 👽 👾 🤖 😺 😸 😹 😻 😼 😽 🙀 😿 😾 🫠 🫡 🫶',
    '👋 🤚 🖐️ ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🧠 👀 👁️ 👅 👄 👂 👃 👶 🧒 👧 👦 👩 👨 🧑 👵 👴 👑 🥷 🧙 🧚 🧛 🧜 🧞 🧟 🙈 🙉 🙊 🤦 🤷 🙋 💃 🕺 🏃',
    '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋 💯 💢 💥 💫 💦 💨 💬 💭 💤 🔥 ✨ ⭐ 🌟 ⚡ ✅ ❌ ⭕ 🚫 ❓ ❗ ⚠️ ♻️ 🆗 🆒 🆕 🆘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🏳️‍🌈',
    '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦅 🦉 🦇 🐺 🐴 🦄 🐝 🦋 🐌 🐞 🐜 🕷️ 🦂 🐢 🐍 🦎 🦖 🐙 🦑 🦀 🐡 🐠 🐟 🐬 🐳 🦈 🐊 🐘 🦒 🦘 🦔 🐿️ 🐉 🐾 🌵 🎄 🌲 🌳 🌴 🌱 🌿 ☘️ 🍀 🍁 🍂 🍄 🌹 🌷 🌸 🌻 🌼 🌙 🌞 🌈 ☀️ 🌧️ ❄️ 🌊',
    '🍕 🍔 🍟 🌭 🥪 🌮 🌯 🥙 🥚 🍳 🥓 🥩 🍗 🍖 🍜 🍝 🍣 🍱 🥟 🍤 🍚 🍙 🍛 🥡 🍎 🍏 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥝 🍅 🥑 🥕 🌽 🥦 🍞 🧀 🥐 🥞 🍿 🍦 🍰 🎂 🍩 🍪 🍫 🍬 🍭 🍯 ☕ 🍵 🧋 🍺 🍻 🥂 🍷 🍹 🧃',
    '🎉 🎊 🎁 🎈 🎀 🎆 🎇 🧨 🏆 🥇 🥈 🥉 ⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🏸 🥊 🛹 🎯 🎮 🕹️ 🎲 🧩 🎨 🎬 🎤 🎧 🎼 🎹 🎸 🎵 🎶 📷 📱 💻 📚 📝 💡 🔑 💎 💰 💸 ⏰ 🧸 🪄 🚀 🛸 ✈️ 🚁 🚗 🚕 🚌 🚲 🚂 🚢 🏠 🏰 🏖️ 🌍 🌎 🌏 🌌 🪐 🗿'
  ].map(group => group.split(' '));
  const tabs = emojiPicker.querySelector('.emoji-tabs');
  const choices = emojiPicker.querySelector('.emoji-list');
  function emojiButton(symbol, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = symbol;
    button.onclick = action;
    return button;
  }
  function selectGroup(index) {
    Array.from(tabs.children).forEach((tab, i) => tab.setAttribute('aria-pressed', i === index));
    choices.replaceChildren(...groups[index].map(symbol => emojiButton(symbol, () => {
      const { value, selectionStart, selectionEnd, maxLength } = messageInput;
      if (value.length - (selectionEnd - selectionStart) + symbol.length > maxLength) return;
      messageInput.setRangeText(symbol, selectionStart, selectionEnd, 'end');
      messageInput.dispatchEvent(new Event('input', { bubbles: true }));
      emojiPicker.classList.add('hidden');
      messageInput.focus();
    })));
    choices.scrollTop = 0;
  }
  groups.forEach((group, i) => tabs.append(emojiButton(group[0], () => selectGroup(i))));
  selectGroup(0);

  // Close emoji picker on click outside
  document.addEventListener('click', (e) => {
    if (!emojiPicker.contains(e.target) && e.target !== btnToggleEmoji) {
      emojiPicker.classList.add('hidden');
    }
  });

  // Sound toggle
  btnToggleSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? '🔔' : '🔕';
  });

  // Mobile sidebar toggle
  btnToggleUsers.addEventListener('click', () => {
    usersSidebar.classList.toggle('active');
  });

  // --- Edit Profile Modal ---
  btnEditProfile.addEventListener('click', () => {
    archive.checked = saved;
    editNickname.value = currentUser.username;
    renderEditProfileGrids();
    profileModal.classList.add('active');
  });

  btnCancelEdit.addEventListener('click', () => {
    profileModal.classList.remove('active');
  });

  function renderEditProfileGrids() {
    editAvatarGrid.innerHTML = avatarGrid.innerHTML;
    editColorPickerList.innerHTML = colorPickerList.innerHTML;

    if (currentUser.avatar.startsWith('data:')) showPhoto(editAvatarGrid, currentUser.avatar);
    editAvatarGrid.querySelectorAll('button').forEach(btn =>
      btn.classList.toggle('active', btn.dataset.avatar === currentUser.avatar));
    let selectedAvatar = currentUser.avatar;
    let selectedColor = currentUser.color;

    setupSelectorGrid(editAvatarGrid, 'avatar', (val) => selectedAvatar = val);
    setupSelectorGrid(editColorPickerList, 'color', (val) => selectedColor = val);

    editProfileForm.onsubmit = (e) => {
      e.preventDefault();
      const newName = editNickname.value.trim();
      if (!newName) return;

      saved = archive.checked;
      if (saved) record([]);
      else if (localStorage.getItem(archiveKey) !== null) {
        recent = [];
        localStorage.removeItem(archiveKey);
        document.querySelectorAll('.archived').forEach(el => el.remove());
      }
      currentUser.username = newName;
      currentUser.avatar = selectedAvatar;
      currentUser.color = selectedColor;

      localStorage.setItem('whisper_user', JSON.stringify(currentUser));
      if (socket) {
        socket.emit('user:update_profile', currentUser);
      }
      profileModal.classList.remove('active');
    };
  }

  // Run initial setup
  init();

})();
