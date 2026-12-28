// Chat sessions, kept in this browser's localStorage. Each session belongs to one scope (page).
// A session is created by its first question, so there are never empty ones to clean up.

const STORAGE_KEY = 'portfolio-chat-sessions'
const MAX_SESSIONS = 50
const HISTORY_LIMIT = 12
export const MAX_QUESTION = 1000
export const CHAT_ENDPOINT = '/api/chat'

const read = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
        return Array.isArray(saved) ? saved.filter((item) => item?.id && item.scope && Array.isArray(item.messages)) : []
    } catch {
        return []
    }
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

// active: scope -> session id, or null for a new, still empty chat. Unset means "the latest one".
let state = { sessions: read(), active: {} }
const listeners = new Set()
const requests = new Map()

const publish = (next) => {
    state = next
    listeners.forEach((listener) => listener())
}

const persist = () => {
    // Unfinished answers are not saved: after a reload the question offers a retry instead.
    const sessions = state.sessions.map((session) => ({
        ...session,
        messages: session.messages.filter(({ status }) => status !== 'streaming'),
    }))
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    } catch {
        // Storage blocked or full: the chat still works until the tab closes.
    }
}

window.addEventListener('storage', ({ key }) => {
    if (key !== STORAGE_KEY && key !== null) return
    // Another tab changed the list. Keep our copy of sessions we are answering right now.
    const saved = read()
    const streaming = state.sessions.filter(({ id }) => requests.has(id))
    publish({
        ...state,
        sessions: [...streaming, ...saved.filter(({ id }) => !requests.has(id))].sort((a, b) => b.updatedAt - a.updatedAt),
    })
})

export const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
}

export const getState = () => state

export const activeSession = ({ sessions, active }, scope) => {
    if (active[scope] === null) return null
    return sessions.find((session) => session.id === active[scope] && session.scope === scope)
        ?? sessions.find((session) => session.scope === scope)
        ?? null
}

const updateSession = (id, change) => publish({
    ...state,
    sessions: state.sessions.map((session) => (session.id === id ? { ...session, ...change(session) } : session)),
})

export const openSession = (scope, id) => publish({ ...state, active: { ...state.active, [scope]: id } })

export const startNewChat = (scope) => openSession(scope, null)

export const deleteSession = (id) => {
    requests.get(id)?.abort()
    requests.delete(id)
    const session = state.sessions.find((item) => item.id === id)
    if (!session) return
    const wasActive = activeSession(state, session.scope)?.id === id
    publish({
        sessions: state.sessions.filter((item) => item.id !== id),
        active: wasActive ? { ...state.active, [session.scope]: null } : state.active,
    })
    persist()
}

export const deleteAllSessions = () => {
    requests.forEach((request) => request.abort())
    requests.clear()
    publish({ sessions: [], active: {} })
    persist()
}

export const stopAnswer = (id) => requests.get(id)?.abort()

async function* readLines(body) {
    const reader = body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()
        for (const line of lines) if (line) yield JSON.parse(line)
    }
}

const requestAnswer = async (id, lang) => {
    const session = state.sessions.find((item) => item.id === id)
    const history = session.messages
        .filter(({ text, status }) => text && status !== 'error')
        .slice(-HISTORY_LIMIT)
        .map(({ role, text }) => ({ role, text }))
    const answerId = newId()
    const abort = new AbortController()
    requests.set(id, abort)

    const updateAnswer = (change) => updateSession(id, ({ messages }) => ({
        messages: messages.map((message) => (message.id === answerId ? { ...message, ...change(message) } : message)),
    }))

    updateSession(id, ({ messages }) => ({
        messages: [...messages, { id: answerId, role: 'assistant', text: '', status: 'streaming' }],
    }))

    try {
        const response = await fetch(CHAT_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ scope: session.scope, lang, session: session.id, messages: history }),
            signal: abort.signal,
        })
        if (!response.ok) {
            const { error } = await response.json().catch(() => ({}))
            throw Object.assign(new Error(error), { code: error })
        }

        let finished = false
        for await (const line of readLines(response.body)) {
            if (line.error) throw Object.assign(new Error(line.error), { code: line.error })
            if (line.text) updateAnswer(({ text }) => ({ text: text + line.text }))
            if (line.done) finished = true
        }
        if (!finished) throw new Error('interrupted')
        updateAnswer(() => ({ status: 'done' }))
    } catch (error) {
        updateAnswer(() => (abort.signal.aborted
            ? { status: 'stopped' }
            : { status: 'error', error: error.code ?? 'upstream' }))
    } finally {
        if (requests.get(id) === abort) requests.delete(id)
        updateSession(id, () => ({ updatedAt: Date.now() }))
        persist()
    }
}

export const ask = (scope, lang, question) => {
    const text = question.trim().slice(0, MAX_QUESTION)
    if (!text) return
    const current = activeSession(state, scope)
    if (current && requests.has(current.id)) return

    const now = Date.now()
    const message = { id: newId(), role: 'user', text, status: 'done' }
    const session = current
        ? { ...current, updatedAt: now, messages: [...current.messages, message] }
        : { id: newId(), scope, title: text.slice(0, 60), createdAt: now, updatedAt: now, messages: [message] }

    publish({
        sessions: [session, ...state.sessions.filter(({ id }) => id !== session.id)].slice(0, MAX_SESSIONS),
        active: { ...state.active, [scope]: session.id },
    })
    persist()
    requestAnswer(session.id, lang)
}

// Drops a failed or stopped answer and asks its question again.
export const retry = (id, lang) => {
    if (requests.has(id)) return
    updateSession(id, ({ messages }) => ({
        messages: messages.at(-1)?.role === 'assistant' ? messages.slice(0, -1) : messages,
    }))
    requestAnswer(id, lang)
}
