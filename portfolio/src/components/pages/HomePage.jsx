import { personalInfo } from '../../data/personal'
import { projects } from '../../data/projects'
import { publications } from '../../data/publications'
import { experience } from '../../data/experience'
import { skills, homeCredentials } from '../../data/skills'
import profile from '../../assets/profile2.jpg'

// 프로필 사진 표시 플래그 (임시 비활성화: false, 다시 표시하려면 true로 설정)
const SHOW_PROFILE_IMAGE = false

export default function HomePage({ lang, navigate }) {
    const detailLink = (path, label) => {
        const href = `${lang === 'ko' ? '/ko' : ''}${path}`
        return <a href={href} onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            navigate(href)
        }}>{label}</a>
    }
    return (
        <main className="academic-home" lang={lang}>
            <section className={`academic-intro${SHOW_PROFILE_IMAGE ? '' : ' no-portrait'}`} aria-labelledby="profile-name">
                <div>
                    <h1 id="profile-name">{personalInfo.name[lang]}</h1>
                    <p className="academic-role">{lang === 'ko' ? '게임 개발 · 시뮬레이션 · AI 연구 및 엔지니어링' : 'Game Development · Simulation · AI Research & Engineering'}</p>
                    <p>{lang === 'ko'
                        ? 'Unreal Engine과 Unity로 게임 및 시뮬레이션 환경을 구축하고, 그 안에서 동작하는 AI를 연구·개발합니다. 최신 논문을 바탕으로 기술 트렌드를 분석해 벤치마크 환경을 설계하며, 모델 학습과 실험부터 추론 최적화, 실제 시스템 통합까지 전 과정을 수행한 엔지니어링 실무 경험을 보유하고 있습니다. 최근에는 AI 에이전트 기반의 워크플로우 구축에 깊은 관심을 가지고 있습니다.'
                        : 'I build game and simulation environments with Unreal Engine and Unity, and research and develop the AI that runs inside them. I analyze technical trends from recent papers to design benchmark environments, and have hands-on engineering experience across the full process, from model training and experiments to inference optimization and integration into real systems. Recently, I have been deeply interested in building workflows based on AI agents.'}</p>
                    <div className="academic-contact">
                        <a href={`mailto:${personalInfo.email}`}>Email</a><span>/</span>
                        <a href={personalInfo.blog} target="_blank" rel="noopener noreferrer">Notion</a><span>/</span>
                        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a><span>/</span>
                        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    </div>
                </div>
                {SHOW_PROFILE_IMAGE && (
                    <img className="academic-portrait" src={profile} alt={personalInfo.name[lang]} />
                )}
            </section>
            <section id="news" aria-labelledby="news-heading">
                <h2 id="news-heading">{lang === 'ko' ? '최근 소식' : 'News'}</h2>
                <ul className="academic-news">
                    <li><span className="academic-meta">2026.11</span><div>{lang === 'ko' ? '2026 G-STAR에서 게임을 전시했습니다.' : 'Exhibited a game at G-STAR 2026.'}</div></li>
                    <li><span className="academic-meta">2026.10</span><div>{lang === 'ko' ? '개인 활동으로 게임 개발팀 ' : 'Founded '}<a href="https://www.teomestudio.com" target="_blank" rel="noopener noreferrer">Teome Studio</a>{lang === 'ko' ? '를 만들어 ' : ', an independent game team, as a personal project outside my full-time role; now developing '}{detailLink('/projects/orbitparty', lang === 'ko' ? '오르빗파티' : 'ORBIT PARTY')}{lang === 'ko' ? '를 개발하고 있습니다.' : '.'}</div></li>
                    <li><span className="academic-meta">2026.07</span><div>{lang === 'ko' ? 'Astrapuffs (P3CO, Inc.)에서 AI Researcher, Game AI로 일을 시작했습니다.' : 'Joined Astrapuffs (P3CO, Inc.) as an AI Researcher, Game AI.'}</div></li>
                    <li><span className="academic-meta">2026.07</span><div>{detailLink('/publications/learned-coordination-conventions', 'Learned Coordination Conventions in Cooperative MARL')}{lang === 'ko' ? ' — ICML 2026 NExT-Game 워크숍 포스터 승인.' : ' — accepted as a poster at the ICML 2026 NExT-Game Workshop.'}</div></li>
                    <li><span className="academic-meta">2026.07</span><div>{lang === 'ko' ? 'OPIc Intermediate Mid 2 (IM2) 취득.' : 'Earned OPIc Intermediate Mid 2 (IM2).'}</div></li>
                    <li><span className="academic-meta">2026.06</span><div><a href="https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2" target="_blank" rel="noopener noreferrer">AMD Schola</a>{lang === 'ko' ? ' — RLlib-Schola 동기화 문제 수정 PR이 공식 저장소에 머지되었습니다.' : ' — my PR fixing RLlib-Schola synchronization was merged into the official repository.'}</div></li>
                    <li><span className="academic-meta">2026.06</span><div><a href="/images/experience/Coursera%205TAEFIIDLBRK.pdf" target="_blank" rel="noopener noreferrer">Deep Learning Specialization</a>{lang === 'ko' ? ' — DeepLearning.AI의 5개 코스 수료.' : ' — completed all five DeepLearning.AI courses.'}</div></li>
                    <li><span className="academic-meta">2026.05</span><div>{detailLink('/publications/pcsp', 'One Policy, Infinite NPCs (PCSP)')}{lang === 'ko' ? ' — arXiv 등재.' : ' — available on arXiv.'} <a href="https://arxiv.org/abs/2605.23652" target="_blank" rel="noopener noreferrer">arXiv ↗</a></div></li>
                    <li><span className="academic-meta">2026.01</span><div><a href="/images/experience/aws.png" target="_blank" rel="noopener noreferrer">AWS Certified Solutions Architect – Associate</a>{lang === 'ko' ? ' 취득.' : ' certification earned.'}</div></li>
                </ul>
            </section>
            <section id="research" aria-labelledby="research-heading">
                <h2 id="research-heading">{lang === 'ko' ? '연구' : 'Research'}</h2>
                <div className="academic-list">
                    {publications.map((paper) => (
                        <article className="academic-entry academic-media-entry" key={paper.id}>
                            {detailLink(`/publications/${paper.id}`, <img className="academic-preview academic-paper-preview" src={paper.image} alt={paper.title} loading="lazy" />)}
                            <div>
                            <h3>{detailLink(`/publications/${paper.id}`, paper.title)}</h3>
                            <p className="academic-authors">{paper.authors}</p>
                            <p className="academic-meta">{paper.venue} · {paper.date}{paper.status ? ` · ${paper.status[lang]}` : ''}</p>
                            <p>{paper.description[lang]}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <section id="projects" aria-labelledby="projects-heading">
                <h2 id="projects-heading">{lang === 'ko' ? '프로젝트' : 'Projects'}</h2>
                <div className="academic-list">
                    {projects.map((project) => (
                        <article className="academic-entry academic-media-entry" key={project.slug}>
                            {detailLink(`/projects/${project.slug}`, <img className="academic-preview academic-project-preview" src={project.gif || project.image} alt={project.title[lang]} loading="lazy" />)}
                            <div>
                            <h3>{detailLink(`/projects/${project.slug}`, project.title[lang])}</h3>
                            <p className="academic-meta">{project.period?.[lang] ?? project.period}</p>
                            <p>{project.description[lang]}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <section id="skills" aria-labelledby="skills-heading">
                <h2 id="skills-heading">{lang === 'ko' ? '기술 스택' : 'Skills'}</h2>
                <dl className="academic-skills">
                    {skills.map(({ category, items }) => <div key={category}><dt>{category}</dt><dd>{items.map(({ name }) => name).join(' · ')}</dd></div>)}
                </dl>
            </section>
            <section id="experience" aria-labelledby="experience-heading">
                <h2 id="experience-heading">{lang === 'ko' ? '경력' : 'Experience'}</h2>
                <div className="academic-list">
                {experience.map((item) => (
                    <article className="academic-entry" key={item.id}>
                        <div className="academic-experience-heading"><h3>{item.company[lang]}</h3><span className="academic-meta">{item.period}</span></div>
                        <p>{item.role[lang]}</p>
                        <p className="academic-meta">{item.description[lang]}</p>
                    </article>
                ))}
                </div>
            </section>
            {homeCredentials.map(({ title, items }) => (
                <section id={title.en.toLowerCase().replaceAll(' ', '-')} key={title.en} aria-labelledby={`${title.en.replaceAll(' ', '-')}-heading`}>
                    <h2 id={`${title.en.replaceAll(' ', '-')}-heading`}>{title.en === 'Technical Contributions' ? (lang === 'ko' ? '오픈소스 기여' : 'Open Source Contributions') : title.en === 'Languages' && lang === 'en' ? 'Language Proficiency' : title[lang]}</h2>
                    <div className="academic-list">
                        {items.map(({ name, date, details, proofImage, link }) => (
                            <article className="academic-entry" key={name.en}>
                                <div className="academic-experience-heading">
                                    <h3>{proofImage || link ? <a href={proofImage || link} target="_blank" rel="noopener noreferrer">{name[lang]}</a> : name[lang]}</h3>
                                    {date && <span className="academic-meta">{date}</span>}
                                </div>
                                {details[lang].map((detail) => <p className="academic-meta" key={detail}>{detail}</p>)}
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </main>
    )
}
