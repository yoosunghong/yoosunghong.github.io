import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { after, before, beforeEach, test } from 'node:test'
import worker, { knowledgeLang } from '../src/index.js'
import { retrieve } from '../src/retrieval.js'

const knowledge = {
  title: 'Demo project',
  facts: 'Project: Demo',
  elsewhere: 'Other projects: GOBT (/projects/gobt)',
  chunks: [
    { heading: '개요 (Overview)', text: 'demo overview' },
    { heading: 'GC 스파이크', text: '오브젝트 풀링으로 GC 스파이크를 제거했습니다.' },
  ],
}

let gemini
let received
let reply
let env

const sse = (events) => events.map((event) => `data: ${typeof event === 'string' ? event : JSON.stringify(event)}\n\n`).join('')
const delta = (text) => ({ event_type: 'step.delta', index: 1, delta: { type: 'text', text } })

before(async () => {
  gemini = createServer(async (req, res) => {
    let body = ''
    for await (const part of req) body += part
    received = { headers: req.headers, body: JSON.parse(body) }
    res.writeHead(reply.status ?? 200, { 'Content-Type': 'text/event-stream' })
    res.end(reply.body)
  }).listen(0)
  await new Promise((resolve) => gemini.once('listening', resolve))
})
after(() => gemini.close())
beforeEach(() => {
  reply = { body: sse([{ event_type: 'step.delta', delta: { type: 'thought_signature', signature: 'x' } }, delta('안녕'), delta('하세요'), { event_type: 'interaction.completed', interaction: { status: 'completed' } }, '[DONE]']) }
  env = {
    GEMINI_API_KEY: 'test-key',
    GEMINI_ENDPOINT: `http://localhost:${gemini.address().port}/`,
    SITE_ORIGIN: 'https://yoosung.dev',
    loadKnowledge: async (file) => (file.startsWith('project-demo.') ? { ...knowledge, file } : null),
  }
})

const post = (body, headers = {}) => worker.fetch(new Request('https://yoosung.dev/api/chat', {
  method: 'POST',
  headers: { Origin: 'https://yoosung.dev', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
}), env)
const question = (text = '강점이 뭐야?') => ({ scope: 'project/demo', lang: 'ko', messages: [{ role: 'user', text }] })
const lines = async (response) => (await response.text()).trim().split('\n').map((line) => JSON.parse(line))

test('streams answer text and finishes', async () => {
  assert.deepEqual(await lines(await post(question())), [{ text: '안녕' }, { text: '하세요' }, { done: true }])
  assert.equal(received.headers['x-goog-api-key'], 'test-key')
  assert.equal(received.body.store, false)
  assert.match(received.body.system_instruction, /ONE PROJECT/)
  assert.match(received.body.system_instruction, /Matching a skill to projects\n- Every project/)
  assert.match(received.body.system_instruction, /오브젝트 풀링/)
})

test('tells the model which language the question is in, whatever the page language', async () => {
  await lines(await post(question('What is the biggest strength?')))
  assert.match(received.body.system_instruction, /looks like English\.$/)
  await lines(await post({ ...question(), lang: 'en' }))
  assert.match(received.body.system_instruction, /looks like Korean\.$/)
})

test('earlier turns are passed as quoted conversation', async () => {
  const body = question('더 자세히')
  body.messages.unshift({ role: 'user', text: 'first' }, { role: 'assistant', text: 'second' })
  await lines(await post(body))
  assert.match(received.body.input, /Visitor: first\n\nAssistant: second[\s\S]*더 자세히$/)
})

// The two D1 calls the worker uses, on a real SQLite database.
const fakeD1 = () => {
  const db = new DatabaseSync(':memory:')
  const statement = (sql, values = []) => ({ bind: (...next) => statement(sql, next), run: () => db.prepare(sql).run(...values) })
  return { prepare: (sql) => statement(sql), batch: async (list) => list.map((item) => item.run()), rows: () => db.prepare('SELECT * FROM chat_log ORDER BY id').all() }
}
const postLogged = async (body, read = lines) => {
  const waiting = []
  const response = await worker.fetch(new Request('https://yoosung.dev/api/chat', {
    method: 'POST', headers: { Origin: 'https://yoosung.dev' }, body: JSON.stringify(body),
  }), env, { waitUntil: (promise) => waiting.push(promise) })
  const result = await read(response)
  await Promise.all(waiting)
  return result
}

test('logs each question with its answer, including failures', async () => {
  env.DB = fakeD1()
  await postLogged({ ...question(), session: 'abc-1' })
  reply = { body: sse([delta('partial'), { event_type: 'error', error: { message: 'x' } }]) }
  await postLogged({ ...question('다음'), session: 'bad session!' })
  const rows = env.DB.rows().map(({ session, scope, lang, question: q, answer, status }) => [session, scope, lang, q, answer, status])
  assert.deepEqual(rows, [
    ['abc-1', 'project/demo', 'ko', '강점이 뭐야?', '안녕하세요', 'done'],
    [null, 'project/demo', 'ko', '다음', 'partial', 'upstream'],
  ])
})

test('logs an answer the visitor stopped, and a broken log never breaks the answer', async () => {
  env.DB = fakeD1()
  await postLogged(question(), (response) => response.body.cancel())
  assert.equal(env.DB.rows()[0].status, 'stopped')
  env.DB = { prepare: () => ({ bind: () => null }), batch: async () => { throw new Error('down') } }
  assert.deepEqual((await postLogged(question())).at(-1), { done: true })
})

test('answers the suggested saju question as written, and adds the reading to the prompt for others', async () => {
  await lines(await post(question()))
  assert.doesNotMatch(received.body.system_instruction, /# SAJU/)
  received = null
  const [reading, end] = await lines(await post(question('사주를 알려주세요')))
  assert.match(reading.text, /^양력 2000년[\s\S]*경금\(庚金\)[\s\S]*역할이 맞습니다\.$/)
  assert.deepEqual([end, received], [{ done: true }, null])
  await lines(await post(question('사주에서 직업운은 어때?')))
  assert.match(received.body.system_instruction, /# SAJU[\s\S]*경금\(庚金\)/)
  const followUp = question('더 자세히')
  followUp.messages.unshift({ role: 'user', text: 'Read Yoosung’s saju (Four Pillars)' }, { role: 'assistant', text: '...' })
  await lines(await post(followUp))
  assert.match(received.body.system_instruction, /# SAJU/)
})

test('answers the suggested strength question as written, but not for a project page question', async () => {
  const demo = env.loadKnowledge
  env.loadKnowledge = async (file) => (file.startsWith('home.') ? knowledge : demo(file))
  received = null
  const [ko, end] = await lines(await post({ ...question('가장 큰 강점이 무엇인가요?'), scope: 'home' }))
  assert.match(ko.text, /^홍유성 님의 가장 큰 강점은[\s\S]*ICML 2026[\s\S]*Schola/)
  const [en] = await lines(await post({ ...question('What is Yoosung’s biggest strength?'), lang: 'en', scope: 'home' }))
  assert.match(en.text, /^Yoosung’s biggest strength[\s\S]*ICML 2026[\s\S]*Schola/)
  assert.deepEqual([end, received], [{ done: true }, null])
  await lines(await post(question('가장 큰 강점이 무엇인가요?')))
  assert.match(received.body.system_instruction, /# YOOSUNG'S STRENGTHS/)
  await lines(await post(question('더 자세히')))
  assert.doesNotMatch(received.body.system_instruction, /# YOOSUNG'S STRENGTHS/)
})

test('rejects other origins, bad input and unknown pages', async () => {
  assert.equal((await post(question(), { Origin: 'https://evil.example' })).status, 403)
  assert.equal((await post('{')).status, 400)
  assert.equal((await post({ ...question(), scope: '../secret' })).status, 400)
  assert.equal((await post(question('x'.repeat(1001)))).status, 400)
  assert.equal((await post({ ...question(), scope: 'project/nope' })).status, 404)
})

test('reports rate limits, missing key and Gemini failures', async () => {
  env.RATE_LIMITER = { limit: async () => ({ success: false }) }
  assert.equal((await post(question())).status, 429)
  delete env.RATE_LIMITER
  reply = { status: 429, body: '{}' }
  assert.deepEqual(await lines(await post(question())), [{ error: 'busy' }])
  reply = { body: sse([delta('partial'), { event_type: 'error', error: { code: 'gateway_timeout', message: 'x' } }]) }
  assert.deepEqual(await lines(await post(question())), [{ text: 'partial' }, { error: 'upstream' }])
  delete env.GEMINI_API_KEY
  assert.equal((await post(question())).status, 503)
  assert.deepEqual(await (await worker.fetch(new Request('https://yoosung.dev/api/chat'), env)).json(), { ready: false })
})

test('searches the knowledge written in the language of the question', () => {
  assert.equal(knowledgeLang('MAPPO가 뭐야', 'en'), 'ko')
  assert.equal(knowledgeLang('What was the hardest problem?', 'ko'), 'en')
  assert.equal(knowledgeLang('MAPPO?', 'ko'), 'ko')
})

test('retrieval keeps the overview and the matching section, in page order, within budget', () => {
  const filler = Array.from({ length: 30 }, (_, i) => ({ heading: `섹션 ${i}`, text: `무관한 내용 ${i} `.repeat(40) }))
  const chunks = [knowledge.chunks[0], ...filler, knowledge.chunks[1]]
  const picked = retrieve(chunks, { question: 'GC 스파이크는 어떻게 없앴나요?', budget: 2000 })
  assert.equal(picked[0].heading, '개요 (Overview)')
  assert.equal(picked.at(-1).heading, 'GC 스파이크')
  assert.ok(picked.reduce((n, c) => n + c.heading.length + c.text.length, 0) <= 2000)
})
