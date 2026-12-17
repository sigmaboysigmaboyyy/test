const reactions = new Set(('happy laugh hug kiss angry cry dance wave smile clap wink blush pat cuddle sleep ' +
  'think confused bored highfive facepalm shrug stare shocked poke smug nod nope thumbsup handhold ' +
  'salute spin run yawn sip bonk handshake slap tickle blowkiss pout shake tableflip').split(' '));
const synonyms = {
  lol:'laugh', funny:'laugh', lmao:'laugh', haha:'laugh', 'смешно':'laugh', 'смех':'laugh', '笑':'laugh',
  hi:'wave', hello:'wave', bye:'wave', 'привет':'wave', '你好':'wave', love:'kiss', '爱':'kiss',
  'поцелуй':'kiss', hugs:'hug', 'обнять':'hug', '抱抱':'hug', sad:'cry', 'грустно':'cry', '哭':'cry',
  '开心':'happy', 'радость':'happy', dancing:'dance', '跳舞':'dance', 'танец':'dance',
  wow:'shocked', yes:'nod', no:'nope', ok:'thumbsup', mad:'angry', sleeping:'sleep'
};
const cache = new Map();

async function search(query) {
  const tag = Object.hasOwn(synonyms, query) ? synonyms[query] : query;
  const reaction = reactions.has(tag);
  const params = new URLSearchParams({
    action:'query', generator:'search', gsrsearch:query + ' intitle:gif',
    gsrnamespace:'6', gsrlimit:'36', prop:'imageinfo', iiprop:'url|size|mime', format:'json'
  });
  const url = reaction ? 'https://nekos.best/api/v2/' + tag + '?amount=15'
    : 'https://commons.wikimedia.org/w/api.php?' + params;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(9000),
    headers: { 'User-Agent': 'WhisperMessenger/1.0 (https://whisper-messenger.onrender.com/)' }
  });
  if (!response.ok) throw Error('Provider unavailable');
  const data = await response.json();
  if (data.error) throw Error('Search failed');
  if (reaction) return data.results.map(item => item.url);
  return Object.values(data.query?.pages || {}).sort((a,b) => a.index - b.index)
    .map(page => page.imageinfo?.[0])
    .filter(info => info?.mime === 'image/gif' && info.duration > 0 &&
      info.size <= 10485760 && info.width <= 1920 && info.height <= 1920)
    .map(info => info.url.split('?')[0]).slice(0,18);
}

module.exports = async (req,res) => {
  const q = String(req.query.q || 'happy').trim().toLowerCase().slice(0,64);
  if (!q) return res.json([]);
  const hit = cache.get(q);
  if (hit && hit.until > Date.now()) return res.json(hit.items);
  try {
    const items = [...new Set(await search(q))];
    if (cache.size >= 128) cache.delete(cache.keys().next().value);
    cache.set(q, {until:Date.now()+60000, items});
    res.json(items);
  } catch {
    res.status(502).json([]);
  }
};
