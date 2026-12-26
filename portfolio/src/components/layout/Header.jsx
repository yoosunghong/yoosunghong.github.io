import { Languages, Moon, Sun } from 'lucide-react'

export default function Header({ isDark, lang, onToggleTheme, onToggleLanguage }) {
    const languageLabel = lang === 'ko' ? 'Switch to English' : '한국어로 전환'
    const themeLabel = lang === 'ko'
        ? (isDark ? '라이트 모드로 전환' : '다크 모드로 전환')
        : (isDark ? 'Switch to light mode' : 'Switch to dark mode')

    return (
        <header className="display-controls" aria-label={lang === 'ko' ? '화면 설정' : 'Display settings'}>
            <button type="button" onClick={onToggleLanguage} aria-label={languageLabel} title={languageLabel} lang={lang === 'ko' ? 'en' : 'ko'}>
                <Languages size={19} aria-hidden="true" />
            </button>
            <button type="button" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
                {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </button>
        </header>
    )
}
