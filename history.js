const { Pool } = require('pg');

const limit = 150;
const mediaBudget = 16 * 1024 * 1024;

// Keep one ordered write stream per server. Render's filesystem is ephemeral.
function createHistory(connectionString) {
  if (!connectionString) throw new Error('Set DATABASE_URL to a persistent PostgreSQL database.');
  const pool = new Pool({ connectionString, max: 1, connectionTimeoutMillis: 8000 });
  pool.on('error', err => console.error('Idle database connection failed', err.code));

  async function restore() {
    await pool.query(`CREATE TABLE IF NOT EXISTS whisper_messages (
      seq bigserial PRIMARY KEY,
      body text NOT NULL,
      media_bytes integer NOT NULL
    )`);
    await pool.query(`CREATE TABLE IF NOT EXISTS whisper_pairs (
      id uuid PRIMARY KEY, a text NOT NULL, b text NOT NULL, name_a text, name_b text,
      UNIQUE(a,b), CHECK(a<b));
      CREATE TABLE IF NOT EXISTS whisper_settings (
        room uuid PRIMARY KEY REFERENCES whisper_pairs(id),
        theme text NOT NULL DEFAULT '', playback jsonb
      );
      CREATE TABLE IF NOT EXISTS whisper_receipts (
        room uuid REFERENCES whisper_pairs(id), sender text, nonce text,
        created_at timestamptz DEFAULT now(), PRIMARY KEY(room,sender,nonce)
      );
      CREATE TABLE IF NOT EXISTS whisper_dm (
      seq bigserial PRIMARY KEY, room uuid REFERENCES whisper_pairs(id) NOT NULL,
      body text NOT NULL, media_bytes integer NOT NULL)`);
  }

  async function list(me) {
    return (await pool.query('SELECT * FROM whisper_pairs WHERE a=$1 OR b=$1', [me])).rows;
  }

  async function pair(first, second) {
    const [a,b] = [first, second].sort((x,y) => x.authorId < y.authorId ? -1 : 1);
    const id = require('node:crypto').randomUUID();
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const result = await client.query(`INSERT INTO whisper_pairs VALUES($1,$2,$3,$4,$5)
        ON CONFLICT(a,b) DO NOTHING RETURNING id`,[id,a.authorId,b.authorId,a.username,b.username]);
      if (result.rowCount && process.env.WHISPER_LEGACY_PAIR) {
        const [firstName, firstIcon, secondName] = JSON.parse(process.env.WHISPER_LEGACY_PAIR);
        // Only consider IDs already bound to an installation before the public room closed.
        const old = (await client.query('SELECT body,media_bytes FROM whisper_messages ORDER BY seq')).rows;
        const messages = old.map(row => JSON.parse(row.body)).filter(m => m.type === 'user' && /^[a-f0-9]{64}$/.test(m.authorId));
        const ids = predicate => [...new Set(messages.filter(predicate).map(m => m.authorId))];
        const firstIds = ids(m => m.username === firstName && m.avatar === firstIcon);
        const secondIds = ids(m => m.username === secondName);
        if (firstIds.length === 1 && secondIds.length === 1 && [firstIds[0],secondIds[0]].sort().join() === [a.authorId,b.authorId].join()) {
          for (const m of messages.filter(m => [a.authorId,b.authorId].includes(m.authorId))) {
            await client.query('INSERT INTO whisper_dm(room,body,media_bytes) VALUES ($1,$2,$3)',
              [id, JSON.stringify(m), (m.image?.length || 0)+(m.avatar?.length || 0)]);
          }
        }
      }
      await client.query('COMMIT');
    } catch(e) {
      await client.query('ROLLBACK');
      throw e;
    } finally { client.release(); }
  }

  async function read(room, me) {
    const result = await pool.query(`SELECT body FROM whisper_dm JOIN whisper_pairs ON room=id
      WHERE room=$1 AND (a=$2 OR b=$2) ORDER BY seq`,[room,me]);
    return result.rows.map(r => JSON.parse(r.body));
  }

  async function append(message, room, nonce) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('LOCK TABLE whisper_dm IN SHARE ROW EXCLUSIVE MODE');
      if (nonce) {
        const receipt = await client.query(`INSERT INTO whisper_receipts(room,sender,nonce)
          VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, [room,message.authorId,nonce]);
        if (!receipt.rowCount) {
          await client.query('COMMIT');
          return false;
        }
        await client.query("DELETE FROM whisper_receipts WHERE room=$1 AND created_at < now() - interval '7 days'", [room]);
      }
      const size = (message.audio?.length || 0) + (message.image?.length || 0) + (message.avatar?.length || 0);
      await client.query('INSERT INTO whisper_dm(body, media_bytes, room) VALUES ($1, $2, $3)',
        [JSON.stringify(message), size, room]);
      const result = await client.query(`DELETE FROM whisper_dm WHERE seq IN (
        SELECT seq FROM (
          SELECT seq, row_number() OVER recent AS position,
                 sum(media_bytes) OVER recent AS cumulative
          FROM whisper_dm WHERE room=$3
          WINDOW recent AS (
            PARTITION BY (body::json->>'track' IS NOT NULL)
            ORDER BY seq DESC
          )
        ) ranked WHERE position > $1 OR cumulative > $2
      )`, [limit, mediaBudget, room]);
      await client.query('COMMIT');
      return true;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }
  }
  async function settings(room) {
    const result = await pool.query('SELECT theme, playback FROM whisper_settings WHERE room=$1', [room]);
    return result.rows[0] || { theme: '', playback: null };
  }

  async function setTheme(room, theme) {
    await pool.query(`INSERT INTO whisper_settings(room, theme) VALUES ($1,$2)
      ON CONFLICT(room) DO UPDATE SET theme=excluded.theme`, [room, theme]);
  }

  async function setPlayback(room, playback) {
    const result = await pool.query(`INSERT INTO whisper_settings(room, playback)
      SELECT $1::uuid, $2::jsonb WHERE EXISTS (
        SELECT 1 FROM whisper_dm WHERE room=$1 AND body::json->>'id'=$3
          AND body::json->>'track' IS NOT NULL)
      ON CONFLICT(room) DO UPDATE SET playback=excluded.playback`, [room, playback, playback.id]);
    return result.rowCount > 0;
  }

  return { restore, append, list, pair, read, settings, setTheme, setPlayback };
}

module.exports = createHistory;
