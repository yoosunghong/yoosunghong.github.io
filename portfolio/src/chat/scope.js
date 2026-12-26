import { projects, getProjectBySlug } from '../data/projects'
import { publications, getPublicationById } from '../data/publications'

// A scope names the page a conversation belongs to, and therefore its knowledge base:
// "home", "publications", "project/<slug>" or "publication/<id>".
export const scopeFromRoute = (route) => {
    if (route.type === 'project' && getProjectBySlug(route.slug)) return `project/${route.slug}`
    if (route.type === 'publication' && getPublicationById(route.id)) return `publication/${route.id}`
    if (route.type === 'publications') return 'publications'
    return 'home'
}

export const scopeKind = (scope) => scope.split('/')[0]

export const pathForScope = (scope) => {
    const [kind, id] = scope.split('/')
    if (kind === 'project') return `/projects/${id}`
    if (kind === 'publication') return `/publications/${id}`
    if (kind === 'publications') return '/publications'
    return '/'
}

export const localizePath = (path, lang) => {
    if (lang !== 'ko' || /^\/ko(\/|$)/.test(path)) return path
    return path === '/' ? '/ko' : `/ko${path}`
}

export const scopeTitle = (scope, lang) => {
    const [kind, id] = scope.split('/')
    if (kind === 'project') return (getProjectBySlug(id)?.title[lang] ?? id).split(': ')[0]
    if (kind === 'publication') return (getPublicationById(id)?.title ?? id).split(': ')[0]
    if (kind === 'publications') return lang === 'ko' ? '논문' : 'Research'
    return lang === 'ko' ? '포트폴리오 전체' : 'Whole portfolio'
}

export const allScopes = () => [
    'home',
    'publications',
    ...projects.map(({ slug }) => `project/${slug}`),
    ...publications.map(({ id }) => `publication/${id}`),
]
