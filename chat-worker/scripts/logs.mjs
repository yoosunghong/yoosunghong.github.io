// Prints recent chats from the production D1 database: npm run logs [-- <number of questions>]
import { spawnSync } from 'node:child_process'

const limit = Number(process.argv[2] ?? 50)
if (!Number.isInteger(limit) || limit < 1) {
  console.error('Usage: npm run logs -- <number of questions>')
  process.exit(1)
}

const sql = `SELECT * FROM chat_log ORDER BY id DESC LIMIT ${limit}`
const result = spawnSync(`npx wrangler@4.172.1 d1 execute DB --remote --json --command "${sql}"`, {
  shell: true,
  encoding: 'utf8',
  maxBuffer: 1 << 28,
  stdio: ['inherit', 'pipe', 'inherit'],
})
if (result.status !== 0) {
  console.error(result.stdout || 'wrangler failed')
  process.exit(1)
}

// Visitors write this text: drop control characters so it cannot drive the terminal.
// eslint-disable-next-line no-control-regex
const clean = (text) => text.replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/g, '')

const sessions = new Map()
for (const row of JSON.parse(result.stdout)[0].results.reverse()) {
  const key = row.session ?? `#${row.id}`
  sessions.set(key, [...(sessions.get(key) ?? []), row])
}
for (const [key, rows] of sessions) {
  console.log(`\n━━ ${clean(rows[0].scope)} · ${rows[0].lang} · ${key}`)
  for (const { created_at: at, question, answer, status } of rows) {
    console.log(`\n[${new Date(at).toLocaleString()}]${status === 'done' ? '' : ` (${status})`}\nQ: ${clean(question)}\nA: ${clean(answer)}`)
  }
}
if (!sessions.size) console.log('No chats yet.')
