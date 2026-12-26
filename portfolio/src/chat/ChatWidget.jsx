import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowUp, History, MessageCircle, Plus, RotateCcw, Square, Trash2, X } from 'lucide-react'
import Markdown from './Markdown'
import { copy } from './copy'
import { localizePath, pathForScope, scopeFromRoute, scopeKind, scopeTitle } from './scope'
import {
    activeSession, ask, CHAT_ENDPOINT, deleteAllSessions, deleteSession, getState,
    MAX_QUESTION, openSession, retry, startNewChat, stopAnswer, subscribe,
} from './chatStore'
import './chat.css'

const NO_MESSAGES = []
const canHover = () => window.matchMedia('(hover: hover)').matches

const useBackendReady = () => {
    const [ready, setReady] = useState(import.meta.env.DEV)
    useEffect(() => {
        if (import.meta.env.DEV) return
        fetch(CHAT_ENDPOINT)
            .then((response) => (response.ok ? response.json() : null))
            .then((status) => setReady(status?.ready === true))
            .catch(() => {})
    }, [])
    return ready
}

function Conversation({ session, scope, lang, t, onNavigate, inputRef }) {
    const [draft, setDraft] = useState('')
    const scrollRef = useRef(null)
    const pinnedRef = useRef(true)
    const messages = session?.messages ?? NO_MESSAGES
    const sessionId = session?.id
    const last = messages.at(-1)
    const streaming = last?.status === 'streaming'
    const canRetry = last && (last.role === 'user' || ['error', 'stopped'].includes(last.status))

    useLayoutEffect(() => {
        pinnedRef.current = true
    }, [sessionId])

    // Follow the answer as it grows, unless the reader has scrolled up.
    useLayoutEffect(() => {
        const element = scrollRef.current
        if (pinnedRef.current) element.scrollTop = element.scrollHeight
    }, [messages])

    const submit = (text) => {
        if (!text.trim() || streaming) return
        pinnedRef.current = true
        ask(scope, lang, text)
        setDraft('')
        if (canHover()) inputRef.current?.focus({ preventScroll: true })
    }

    return (
        <>
            <div
                ref={scrollRef}
                className="chat-scroll"
                role="log"
                aria-busy={streaming}
                tabIndex={0}
                aria-label={t.title}
                onScroll={({ currentTarget: element }) => {
                    pinnedRef.current = element.scrollHeight - element.scrollTop - element.clientHeight < 40
                }}
            >
                {messages.length === 0 && (
                    <div className="chat-intro">
                        <p>{t.intro[scopeKind(scope)]}</p>
                        <ul>
                            {t.suggestions[scopeKind(scope)].map((question) => (
                                <li key={question}><button type="button" onClick={() => submit(question)}>{question}</button></li>
                            ))}
                        </ul>
                    </div>
                )}
                {messages.map((message) => (
                    <div key={message.id} className={`chat-message chat-message-${message.role}`}>
                        {message.role === 'user'
                            ? message.text
                            : <Markdown text={message.text} lang={lang} onNavigate={onNavigate} />}
                        {message.status === 'streaming' && !message.text && (
                            <span className="chat-typing" role="status" aria-label={t.thinking}><i /><i /><i /></span>
                        )}
                        {message.status === 'stopped' && <p className="chat-status">{t.stopped}</p>}
                        {message.status === 'error' && <p className="chat-status chat-error">{t.errors[message.error] ?? t.errors.upstream}</p>}
                    </div>
                ))}
                {canRetry && (
                    <div className="chat-retry">
                        {last.role === 'user' && <span className="chat-status">{t.unanswered}</span>}
                        <button type="button" onClick={() => retry(session.id, lang)}><RotateCcw size={14} aria-hidden="true" />{t.retry}</button>
                    </div>
                )}
            </div>
            <form
                className="chat-form"
                onSubmit={(event) => {
                    event.preventDefault()
                    submit(draft)
                }}
            >
                <textarea
                    ref={inputRef}
                    rows={1}
                    value={draft}
                    maxLength={MAX_QUESTION}
                    placeholder={t.placeholder}
                    aria-label={t.placeholder}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                        // Enter also confirms a Hangul syllable; that must not send the message.
                        if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return
                        event.preventDefault()
                        submit(draft)
                    }}
                />
                {streaming
                    ? <button type="button" className="chat-send" onClick={() => stopAnswer(session.id)} aria-label={t.stop}><Square size={14} fill="currentColor" /></button>
                    : <button type="submit" className="chat-send" disabled={!draft.trim()} aria-label={t.send}><ArrowUp size={18} /></button>}
            </form>
            <p className="chat-note">{t.note}</p>
        </>
    )
}

function SessionList({ sessions, currentId, lang, t, onOpen, onDeleted }) {
    const [confirming, setConfirming] = useState(null)
    const formatDate = (time) => new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(time)

    const remove = (action) => {
        action()
        setConfirming(null)
        onDeleted()
    }

    if (sessions.length === 0) return <p className="chat-list-empty">{t.empty}</p>

    return (
        <>
            <ul className="chat-list">
                {sessions.map((session) => (
                    <li key={session.id} className={session.id === currentId ? 'is-current' : undefined}>
                        <button type="button" className="chat-list-open" aria-current={session.id === currentId || undefined} onClick={() => onOpen(session)}>
                            <span className="chat-list-title">{session.title}</span>
                            <span className="chat-list-meta">{scopeTitle(session.scope, lang)} · {formatDate(session.updatedAt)}</span>
                        </button>
                        {confirming === session.id ? (
                            <span className="chat-confirm">
                                <button type="button" className="chat-danger" autoFocus onClick={() => remove(() => deleteSession(session.id))}>{t.removeConfirm}</button>
                                <button type="button" onClick={() => setConfirming(null)}>{t.cancel}</button>
                            </span>
                        ) : (
                            <button type="button" className="chat-icon-button" aria-label={`${t.remove}: ${session.title}`} title={t.remove} onClick={() => setConfirming(session.id)}>
                                <Trash2 size={16} />
                            </button>
                        )}
                    </li>
                ))}
            </ul>
            <div className="chat-list-footer">
                {confirming === 'all' ? (
                    <span className="chat-confirm">
                        <span>{t.removeAllConfirm}</span>
                        <button type="button" className="chat-danger" autoFocus onClick={() => remove(deleteAllSessions)}>{t.removeConfirm}</button>
                        <button type="button" onClick={() => setConfirming(null)}>{t.cancel}</button>
                    </span>
                ) : <button type="button" onClick={() => setConfirming('all')}>{t.removeAll}</button>}
            </div>
        </>
    )
}

export default function ChatWidget({ route, lang, navigate }) {
    const ready = useBackendReady()
    const [open, setOpen] = useState(false)
    const [showList, setShowList] = useState(false)
    const state = useSyncExternalStore(subscribe, getState)
    const launcherRef = useRef(null)
    const inputRef = useRef(null)
    const panelRef = useRef(null)

    const t = copy[lang]
    const scope = scopeFromRoute(route)
    const session = activeSession(state, scope)

    // Skip on touch screens, where focusing would pop up the keyboard over the suggestions.
    const focusInput = () => window.requestAnimationFrame(() => {
        if (canHover()) inputRef.current?.focus({ preventScroll: true })
    })

    const close = () => {
        setOpen(false)
        window.requestAnimationFrame(() => launcherRef.current?.focus({ preventScroll: true }))
    }

    const toggle = () => {
        if (open) {
            close()
            return
        }
        setOpen(true)
        setShowList(false)
        focusInput()
    }

    const newChat = () => {
        startNewChat(scope)
        setShowList(false)
        focusInput()
    }

    const openFromList = (target) => {
        openSession(target.scope, target.id)
        setShowList(false)
        // A chat answers from its own page's knowledge, so go to that page with it.
        if (target.scope !== scope) navigate(localizePath(pathForScope(target.scope), lang))
        focusInput()
    }

    const followLink = (path) => {
        navigate(path)
        // On phones the panel covers the page that was just opened.
        if (window.matchMedia('(max-width: 600px)').matches) setOpen(false)
    }

    if (!ready) return null

    return (
        <div
            className="chat-widget"
            data-open={open}
            lang={lang}
            onKeyDown={(event) => {
                if (open && event.key === 'Escape' && !event.nativeEvent.isComposing) close()
            }}
        >
            <section
                ref={panelRef}
                tabIndex={-1}
                id="chat-panel"
                className="chat-panel"
                role="dialog"
                aria-label={t.title}
                inert={!open}
            >
                <header className="chat-header">
                    <button
                        type="button"
                        className="chat-icon-button"
                        aria-label={showList ? t.back : t.history}
                        title={showList ? t.back : t.history}
                        aria-expanded={showList}
                        onClick={() => setShowList(!showList)}
                    >
                        {showList ? <ArrowLeft size={18} /> : <History size={18} />}
                    </button>
                    <div className="chat-heading">
                        <strong>{showList ? t.history : t.title}</strong>
                        {!showList && <span>{scopeTitle(scope, lang)}</span>}
                    </div>
                    <button type="button" className="chat-icon-button" aria-label={t.newChat} title={t.newChat} onClick={newChat}><Plus size={19} /></button>
                    <button type="button" className="chat-icon-button" aria-label={t.close} title={t.close} onClick={close}><X size={19} /></button>
                </header>
                <div className="chat-views" data-list={showList}>
                    <div className="chat-view chat-view-list" inert={!showList}>
                        <SessionList key={showList} sessions={state.sessions} currentId={session?.id} lang={lang} t={t} onOpen={openFromList}
                            // The clicked button is gone after deleting; keep focus inside so Escape still works.
                            onDeleted={() => panelRef.current?.focus({ preventScroll: true })} />
                    </div>
                    <div className="chat-view chat-view-conversation" inert={showList}>
                        <Conversation key={scope} session={session} scope={scope} lang={lang} t={t} onNavigate={followLink} inputRef={inputRef} />
                    </div>
                </div>
            </section>
            <button
                ref={launcherRef}
                type="button"
                className="chat-launcher"
                aria-label={open ? t.close : t.open}
                title={open ? undefined : t.open}
                aria-expanded={open}
                aria-controls="chat-panel"
                onClick={toggle}
            >
                <MessageCircle className="chat-launcher-chat" size={24} aria-hidden="true" />
                <X className="chat-launcher-close" size={24} aria-hidden="true" />
            </button>
        </div>
    )
}
