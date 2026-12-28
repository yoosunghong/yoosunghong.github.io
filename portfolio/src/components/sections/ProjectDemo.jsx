import { Download } from 'lucide-react'
import { getDemoDownload } from '../../data/demoDownloads'

const copy = {
    ko: {
        title: '직접 실행해 보기',
        button: 'Windows 데모 내려받기',
        platform: 'Windows 10/11 64비트',
        controls: '조작',
        steps: (exe) => <>압축을 푼 뒤 <code>{exe}</code>를 실행하세요. 설치할 것은 없고, 메뉴에서 한국어와 영어를 고를 수 있습니다.</>,
        warning: '서명하지 않은 앱이라 Windows가 “PC 보호” 경고를 띄울 수 있습니다. 추가 정보 → 실행을 누르면 열립니다. 파일이 커서 Google Drive가 바이러스 검사를 할 수 없다고 안내할 수도 있습니다.',
    },
    en: {
        title: 'Try It Yourself',
        button: 'Download Windows demo',
        platform: 'Windows 10/11 64-bit',
        controls: 'Controls',
        steps: (exe) => <>Unzip and run <code>{exe}</code>. Nothing to install, and the menu switches between English and Korean.</>,
        warning: 'The app is not signed, so Windows may show a “Windows protected your PC” warning. Choose More info → Run anyway to open it. Google Drive may also say the file is too large to scan for viruses.',
    },
}

function ProjectDemo({ slug, lang }) {
    const demo = getDemoDownload(slug)
    if (!demo) return null

    const text = copy[lang]
    return (
        <section className="project-demo">
            <h2>{text.title}</h2>
            <p>{demo.summary[lang]}</p>
            <div className="project-demo-action">
                <a href={demo.url} target="_blank" rel="noopener noreferrer">
                    <Download size={17} aria-hidden="true" />
                    {text.button}
                </a>
                <span>{text.platform} · ZIP {demo.size}</span>
            </div>
            <p>{text.steps(demo.exe)}</p>
            <ul aria-label={text.controls}>
                {demo.controls.map((control) => (
                    <li key={control.en}>
                        {control.keys.map((key) => <kbd key={key}>{key}</kbd>)}
                        {control[lang]}
                    </li>
                ))}
            </ul>
            <p className="project-demo-note">{text.warning}</p>
        </section>
    )
}

export default ProjectDemo
