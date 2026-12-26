// Builds the chat knowledge bases from the same data the pages render.
// Runs at build time (and per request in dev); see scripts/chat-plugin.mjs.
import { personalInfo } from '../data/personal'
import { projects, getProjectBySlug } from '../data/projects'
import { publications, getPublicationById } from '../data/publications'
import { experience } from '../data/experience'
import { skills, homeCredentials } from '../data/skills'
import { allScopes, pathForScope } from './scope'

const MAX_CHUNK = 1500

const label = (lang, ko, en) => (lang === 'ko' ? ko : en)
const bullets = (items = []) => items.map((item) => `- ${item}`).join('\n')

const HTML_TAG = /<\/?(?:a|br|button|details|div|figcaption|figure|img|p|span|strong|em|summary|sup|sub|video|source)\b[^>]*>/gi

const cleanLine = (line) => line
    .replace(/<br\s*\/?>|<\/(?:a|button|div|figcaption|summary)>/gi, ' ')
    .replace(HTML_TAG, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\\([.\-_*()[\]])/g, '$1')

const splitBody = (body) => {
    const parts = []
    let current = ''
    let inFence = false
    for (const line of body.split('\n')) {
        if (/^\s*```/.test(line)) inFence = !inFence
        if (current.length > MAX_CHUNK && !inFence && line.trim() === '') {
            parts.push(current.trim())
            current = ''
        }
        current += `${line}\n`
    }
    if (current.trim()) parts.push(current.trim())
    return parts
}

export const chunkMarkdown = (markdown) => {
    const sections = []
    let path = []
    let body = []
    let inFence = false

    const flush = () => {
        const text = body.join('\n').replace(/\n{3,}/g, '\n\n').trim()
        if (text) {
            const heading = path.map(({ text: name }) => name).join(' > ')
            splitBody(text).forEach((part) => sections.push({ heading, text: part }))
        }
        body = []
    }

    for (const raw of markdown.split(/\r?\n/)) {
        if (/^\s*```/.test(raw)) {
            inFence = !inFence
            body.push(raw)
            continue
        }
        if (inFence) {
            body.push(raw)
            continue
        }
        // h5 and deeper are captions inside a section ("key points", "lessons"): keep them inline.
        const heading = raw.match(/^(#{1,4})\s+(.+)/)
        if (heading) {
            flush()
            const text = cleanLine(heading[2]).replace(/[*`]/g, '').trim()
            // "Problem/Cause/Goal/Solution/Result" all belong to the section above them.
            const level = heading[1].length + (/^(Problem|Cause|Goal|Solution|Result)$/.test(text) ? 0.5 : 0)
            path = [...path.filter((item) => item.level < level), { level, text }]
            continue
        }
        if (/^\s*(\* \* \*|---+)\s*$/.test(raw)) continue
        body.push(cleanLine(raw))
    }
    flush()
    return sections
}

const projectFacts = (project, lang) => [
    `${label(lang, '프로젝트', 'Project')}: ${project.title[lang]}`,
    `${label(lang, '페이지', 'Page')}: ${pathForScope(`project/${project.slug}`)}`,
    project.description[lang],
    project.period && `${label(lang, '기간', 'Period')}: ${project.period}`,
    project.team && `${label(lang, '팀 규모', 'Team')}: ${project.team[lang]}`,
    project.role && `${label(lang, '역할', 'Role')}: ${project.role[lang]}`,
    project.tags && `${label(lang, '기술', 'Technologies')}: ${project.tags.join(', ')}`,
    project.github && `GitHub: ${project.github}`,
    project.youtube && `YouTube: ${project.youtube}`,
    project.paper && `${label(lang, '논문', 'Paper')}: ${project.paper}`,
    project.highlights && `${label(lang, '핵심 내용', 'Highlights')}:\n${bullets(project.highlights[lang])}`,
].filter(Boolean).join('\n')

const publicationFacts = (paper, lang, withAbstract = true) => [
    `${label(lang, '논문', 'Paper')}: ${paper.title}`,
    `${label(lang, '페이지', 'Page')}: ${pathForScope(`publication/${paper.id}`)}`,
    `${label(lang, '저자', 'Authors')}: ${paper.authors}`,
    `${paper.venue} · ${paper.date}${paper.status ? ` · ${paper.status[lang]}` : ''}`,
    `URL: ${paper.url}`,
    paper.description[lang],
    withAbstract && `${label(lang, '초록', 'Abstract')}: ${paper.abstract[lang]}`,
].filter(Boolean).join('\n')

const profile = (lang) => [
    `${label(lang, '이름', 'Name')}: ${personalInfo.name[lang]}`,
    personalInfo.titles[lang].join(' / '),
    `Email: ${personalInfo.email}`,
    `GitHub: ${personalInfo.github}`,
    `LinkedIn: ${personalInfo.linkedin}`,
    `${label(lang, '경력', 'Experience')}:\n${bullets(experience.map((item) => `${item.company[lang]}, ${item.role[lang]} (${item.period})`))}`,
].join('\n')

const projectIndex = (lang, exceptSlug) => bullets(projects
    .filter(({ slug }) => slug !== exceptSlug)
    .map((project) => `${project.title[lang]} (${pathForScope(`project/${project.slug}`)}): ${project.description[lang]}`))

const homeChunks = (lang) => [
    ...experience.map((item) => ({
        heading: `${label(lang, '경력', 'Experience')} > ${item.company[lang]}`,
        text: [
            `${item.role[lang]} (${item.period})`,
            item.description[lang],
            bullets(item.tasks?.[lang]),
            item.tech && `${label(lang, '기술', 'Technologies')}: ${item.tech.join(', ')}`,
        ].filter(Boolean).join('\n'),
    })),
    ...projects.map((project) => ({
        heading: `${label(lang, '프로젝트', 'Projects')} > ${project.title[lang]}`,
        text: projectFacts(project, lang),
    })),
    ...publications.map((paper) => ({
        heading: `${label(lang, '연구', 'Research')} > ${paper.title}`,
        text: publicationFacts(paper, lang, false),
    })),
    {
        heading: label(lang, '기술 스택', 'Skills'),
        text: bullets(skills.map(({ category, items }) => `${category}: ${items.map(({ name }) => name).join(', ')}`)),
    },
    ...homeCredentials.map(({ title, items }) => ({
        heading: title[lang],
        text: items.map(({ name, date, details, link }) => [
            `${name[lang]}${date ? ` (${date})` : ''}${link ? ` ${link}` : ''}`,
            bullets(details[lang]),
        ].join('\n')).join('\n\n'),
    })),
]

export const buildKnowledge = (scope, lang) => {
    const [kind, id] = scope.split('/')
    const base = { scope, lang }

    if (kind === 'project') {
        const project = getProjectBySlug(id)
        return {
            ...base,
            title: project.title[lang],
            facts: projectFacts(project, lang),
            elsewhere: `${profile(lang)}\n\n${label(lang, '다른 프로젝트', 'Other projects')}:\n${projectIndex(lang, id)}`,
            chunks: chunkMarkdown(project.content[lang]),
        }
    }

    if (kind === 'publication') {
        const paper = getPublicationById(id)
        const project = getProjectBySlug({ 'gobt-framework': 'gobt' }[id] ?? id)
        return {
            ...base,
            title: paper.title,
            facts: publicationFacts(paper, lang),
            elsewhere: `${profile(lang)}\n\n${label(lang, '프로젝트', 'Projects')}:\n${projectIndex(lang)}`,
            chunks: project
                ? [
                    { heading: label(lang, '관련 프로젝트', 'Related project'), text: projectFacts(project, lang) },
                    ...chunkMarkdown(project.content[lang]).map((chunk) => ({
                        ...chunk,
                        heading: `${label(lang, '관련 프로젝트', 'Related project')} > ${chunk.heading}`,
                    })),
                ]
                : [],
        }
    }

    if (kind === 'publications') {
        return {
            ...base,
            title: label(lang, '논문 목록', 'Publications'),
            facts: publications.map((paper) => publicationFacts(paper, lang)).join('\n\n'),
            elsewhere: `${profile(lang)}\n\n${label(lang, '프로젝트', 'Projects')}:\n${projectIndex(lang)}`,
            chunks: [],
        }
    }

    return {
        ...base,
        title: label(lang, '포트폴리오 전체', 'Whole portfolio'),
        facts: profile(lang),
        elsewhere: '',
        chunks: homeChunks(lang),
    }
}

export const knowledgeFile = (scope, lang) => `${scope.replace('/', '-')}.${lang}.json`

export const allKnowledge = () => allScopes().flatMap((scope) => ['ko', 'en'].map((lang) => ({
    file: knowledgeFile(scope, lang),
    data: buildKnowledge(scope, lang),
})))
