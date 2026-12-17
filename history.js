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
    const { rows } = await pool.query('SELECT body FROM whisper_messages ORDER BY seq');
    return rows.map(row => JSON.parse(row.body));
  }

  async function append(message) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('LOCK TABLE whisper_messages IN SHARE ROW EXCLUSIVE MODE');
      const size = (message.image?.length || 0) + (message.avatar?.length || 0);
      await client.query('INSERT INTO whisper_messages(body, media_bytes) VALUES ($1, $2)',
        [JSON.stringify(message), size]);
      const result = await client.query(`DELETE FROM whisper_messages WHERE seq IN (
        SELECT seq FROM (
          SELECT seq, row_number() OVER recent AS position,
                 sum(media_bytes) OVER recent AS cumulative
          FROM whisper_messages WINDOW recent AS (ORDER BY seq DESC)
        ) ranked WHERE position > $1 OR cumulative > $2
      )`, [limit, mediaBudget]);
      await client.query('COMMIT');
      return result.rowCount;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }
  }
  return { restore, append };
}

module.exports = createHistory;
