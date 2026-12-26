const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions?alt=sse'

export class GeminiError extends Error {
  constructor(code, detail) {
    super(detail)
    this.code = code
  }
}

async function* serverSentEvents(body) {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += value
      const lines = buffer.split(/\r?\n/)
      buffer = lines.pop()
      for (const line of lines) {
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (data === '[DONE]') return
        if (data) yield JSON.parse(data)
      }
    }
  } finally {
    await reader.cancel().catch(() => {})
  }
}

// Yields the answer text piece by piece.
export async function* streamAnswer({ env, system, input, signal }) {
  const response = await fetch(env.GEMINI_ENDPOINT || ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20',
      'x-goog-api-key': env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      system_instruction: system,
      input,
      stream: true,
      store: false,
      // max_output_tokens includes thinking tokens.
      generation_config: { thinking_level: 'low', max_output_tokens: 3000 },
    }),
    signal,
  })

  if (!response.ok) {
    throw new GeminiError(response.status === 429 ? 'busy' : 'upstream', `${response.status} ${(await response.text()).slice(0, 500)}`)
  }

  let empty = true
  for await (const event of serverSentEvents(response.body)) {
    if (event.event_type === 'step.delta' && event.delta?.type === 'text' && event.delta.text) {
      empty = false
      yield event.delta.text
    } else if (event.event_type === 'error') {
      throw new GeminiError('upstream', JSON.stringify(event.error))
    } else if (event.event_type === 'interaction.completed' && event.interaction?.status === 'failed') {
      throw new GeminiError('upstream', 'interaction failed')
    }
  }
  if (empty) throw new GeminiError('upstream', 'empty answer')
}
