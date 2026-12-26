import { marked } from 'marked'
import { localizePath } from './scope'

// Renders the model's Markdown as React elements. No HTML is ever injected.

const decode = (text) => text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')

function Link({ href, lang, onNavigate, children }) {
    if (/^\/(?!\/)/.test(href)) {
        const isFile = /\.[a-z0-9]+$/i.test(href)
        const path = isFile ? href : localizePath(href, lang)
        return (
            <a
                href={path}
                target={isFile ? '_blank' : undefined}
                rel={isFile ? 'noopener noreferrer' : undefined}
                onClick={(event) => {
                    if (isFile || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                    event.preventDefault()
                    onNavigate(path)
                }}
            >
                {children}
            </a>
        )
    }
    if (/^(https?:\/\/|mailto:)/i.test(href)) {
        return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    }
    return children
}

export default function Markdown({ text, lang, onNavigate }) {
    const inline = (tokens = []) => tokens.map((token, index) => {
        const children = token.tokens ? inline(token.tokens) : decode(token.text ?? token.raw)
        switch (token.type) {
            case 'strong': return <strong key={index}>{children}</strong>
            case 'em': return <em key={index}>{children}</em>
            case 'codespan': return <code key={index}>{children}</code>
            case 'br': return <br key={index} />
            case 'link': return <Link key={index} href={token.href} lang={lang} onNavigate={onNavigate}>{children}</Link>
            default: return <span key={index}>{children}</span>
        }
    })

    const block = (tokens) => tokens.map((token, index) => {
        switch (token.type) {
            case 'space': return null
            case 'list': {
                const List = token.ordered ? 'ol' : 'ul'
                return (
                    <List key={index} start={token.ordered ? token.start : undefined}>
                        {token.items.map((item, itemIndex) => <li key={itemIndex}>{block(item.tokens)}</li>)}
                    </List>
                )
            }
            case 'code': return <pre key={index}><code>{token.text}</code></pre>
            case 'blockquote': return <blockquote key={index}>{block(token.tokens)}</blockquote>
            case 'heading': return <p key={index}><strong>{inline(token.tokens)}</strong></p>
            case 'paragraph': return <p key={index}>{inline(token.tokens)}</p>
            case 'text': return <span key={index}>{token.tokens ? inline(token.tokens) : decode(token.text)}</span>
            default: return <p key={index}>{token.raw}</p>
        }
    })

    return block(marked.lexer(text))
}
