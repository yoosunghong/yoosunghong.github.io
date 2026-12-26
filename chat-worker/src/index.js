import { retrieve } from './retrieval.js'
import { buildInput, buildSystemInstruction } from './prompt.js'
import { streamAnswer } from './gemini.js'

const SCOPE = /^(?:home|publications|(?:project|publication)\/[a-z0-9-]{1,80})$/
const MAX_BODY = 60_000
const MAX_QUESTION = 1000
const MAX_ANSWER = 4000
const MAX_MESSAGES = 12
const TIMEOUT = 60_000

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
})

const parseRequest = (raw) => {
  if (raw.length > MAX_BODY) return null
  let body
  try {
    body = JSON.parse(raw)
  } catch {
    return null
  }
  const { scope, lang, messages } = body ?? {}
  if (typeof scope !== 'string' || !SCOPE.test(scope) || !['ko', 'en'].includes(lang) || !Array.isArray(messages)) return null

  const valid = messages.every((message) => ['user', 'assistant'].includes(message?.role) && typeof message.text === 'string' && message.text.trim())
  const last = messages.at(-1)
  if (!valid || last?.role !== 'user' || last.text.length > MAX_QUESTION) return null

  return {
    scope,
    lang,
    messages: messages.slice(-MAX_MESSAGES).map(({ role, text }) => ({
      role,
      text: text.slice(0, role === 'user' ? MAX_QUESTION : MAX_ANSWER),
    })),
  }
}

const loadKnowledge = async (env, scope, lang) => {
  const file = `${scope.replace('/', '-')}.${lang}.json`
  if (env.loadKnowledge) return env.loadKnowledge(file)
  const response = await fetch(`${env.SITE_ORIGIN}/chat-kb/${file}`, { cf: { cacheTtl: 300, cacheEverything: true } })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`knowledge ${file}: ${response.status}`)
  return response.json()
}

// Knowledge exists in both languages; search the one the question is written in.
export const knowledgeLang = (question, pageLang) => {
  if (/[가-힣]/.test(question)) return 'ko'
  return (question.match(/[a-z]{2,}/gi) ?? []).length >= 3 ? 'en' : pageLang
}

async function answer(request, env) {
  if (!env.ALLOW_ANY_ORIGIN && request.headers.get('Origin') !== env.SITE_ORIGIN) return json(403, { error: 'forbidden' })
  if (!env.GEMINI_API_KEY) return json(503, { error: 'not_configured' })

  if (env.RATE_LIMITER) {
    const { success } = await env.RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })
    if (!success) return json(429, { error: 'rate_limited' })
  }

  const parsed = parseRequest(await request.text())
  if (!parsed) return json(400, { error: 'bad_request' })
  const { scope, lang, messages } = parsed

  const question = messages.at(-1).text
  const contentLang = knowledgeLang(question, lang)
  const knowledge = await loadKnowledge(env, scope, contentLang)
  if (!knowledge) return json(404, { error: 'unknown_scope' })

  const passages = retrieve(knowledge.chunks, {
    question,
    previousQuestion: messages.slice(0, -1).findLast(({ role }) => role === 'user')?.text,
    // In characters. English needs about half as many tokens per character as Korean.
    budget: contentLang === 'ko' ? 16000 : 28000,
  })
  const system = buildSystemInstruction({
    kind: scope.split('/')[0],
    knowledge,
    passages,
    lang,
    today: new Date().toISOString().slice(0, 10),
  })

  // One JSON object per line: {text}, then {done} or {error}.
  const encoder = new TextEncoder()
  const abort = new AbortController()
  const timer = setTimeout(() => abort.abort(), TIMEOUT)
  const stream = new ReadableStream({
    async start(controller) {
      const send = (line) => {
        if (!abort.signal.aborted) controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`))
      }
      try {
        for await (const text of streamAnswer({ env, system, input: buildInput(messages), signal: abort.signal })) send({ text })
        send({ done: true })
      } catch (error) {
        console.error('chat failed:', error.message)
        send({ error: error.code === 'busy' ? 'busy' : 'upstream' })
      } finally {
        clearTimeout(timer)
        try {
          controller.close()
        } catch {
          // The visitor already disconnected.
        }
      }
    },
    cancel() {
      clearTimeout(timer)
      abort.abort()
    },
  })

  return new Response(stream, {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  })
}

export default {
  async fetch(request, env) {
    // The widget asks this first and stays hidden until the backend is ready.
    if (request.method === 'GET') return json(200, { ready: Boolean(env.GEMINI_API_KEY) })
    if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' })
    try {
      return await answer(request, env)
    } catch (error) {
      console.error('chat failed:', error)
      return json(500, { error: 'upstream' })
    }
  },
}
