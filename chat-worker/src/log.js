// Keeps every question and answer in D1 so the site owner can read them later (npm run logs).
// No IP address or other visitor data is stored; `session` only groups the turns of one chat.

const CREATE = `CREATE TABLE IF NOT EXISTS chat_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  session TEXT,
  scope TEXT NOT NULL,
  lang TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  status TEXT NOT NULL
)`
const INSERT = 'INSERT INTO chat_log (created_at, session, scope, lang, question, answer, status) VALUES (?, ?, ?, ?, ?, ?, ?)'

// status: done, stopped (by the visitor), timeout, busy or upstream (Gemini failures).
export const saveLog = async (db, { createdAt, session, scope, lang, question, answer, status }) => {
  if (!db) return
  try {
    await db.batch([
      db.prepare(CREATE),
      db.prepare(INSERT).bind(createdAt, session, scope, lang, question, answer, status),
    ])
  } catch (error) {
    // A logging failure must never cost the visitor their answer.
    console.error('chat log failed:', error.message)
  }
}
