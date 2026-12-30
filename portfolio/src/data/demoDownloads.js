// Windows demo downloads shown at the top of the project pages.
//
// The zips are assets of the `demos` release in this repository. While `url` is empty, the
// page shows no download block at all. Update `size` when a new zip is uploaded.
const RELEASE = 'https://github.com/yoosunghong/yoosunghong.github.io/releases/download/demos'

const demoDownloads = {
    'dynamic-eqs': {
        url: `${RELEASE}/DynamicEQS-Demo-Win64.zip`,
        size: '872 MB',
        exe: 'DEDemo.exe',
        summary: {
            ko: '수동 고정 가중치와 학습된 동적 가중치로 치르는 5대5 경기를 나란히 보고, 고정 가중치를 직접 바꿔 볼 수 있습니다. 데모의 경기 점수는 실험 결과가 아닙니다.',
            en: 'Watch 5v5 matches played with hand-set and learned EQS weights side by side, and change the hand-set weights yourself. Scores in the demo are not experiment results.',
        },
        controls: [
            { keys: ['Esc'], ko: '메뉴', en: 'Menu' },
            { keys: ['E'], ko: 'EQS 후보 점수', en: 'EQS candidate scores' },
            { keys: ['R'], ko: '다시 시작', en: 'Restart' },
            { keys: ['P'], ko: '일시정지', en: 'Pause' },
            { keys: ['F'], ko: '2배속', en: 'Double speed' },
            { keys: ['N'], ko: '다음 경기 쌍', en: 'Next match pair' },
        ],
    },
    pcsp: {
        url: `${RELEASE}/PCSP-Demo-Win64.zip`,
        size: '454 MB',
        exe: 'PCSPDemo.exe',
        summary: {
            ko: '300가지 페르소나를 나눠 가진 주민 1,024명의 도시를 위에서 관찰하거나 직접 걸어 다니고, 두 주민의 행동을 비교할 수 있습니다.',
            en: 'Observe a city of 1,024 residents, who share 300 personas, from above, walk through it yourself, and compare what two residents choose to do.',
        },
        controls: [
            { keys: ['Esc'], ko: '메뉴', en: 'Menu' },
            { keys: ['1', '2', '3', '4'], ko: '관찰 · 걷기 · 비교 · 성능', en: 'Observe · Walk · Compare · Performance' },
            { keys: ['W', 'A', 'S', 'D'], ko: '이동', en: 'Move' },
            { keys: ['P'], ko: '판단 방식 (페르소나 켬 · 욕구 규칙 · 페르소나 끔)', en: 'Decision mode (persona on · needs rules · persona off)' },
            { keys: ['K'], ko: '일시정지', en: 'Pause' },
            { keys: ['R'], ko: '다시 시작', en: 'Restart' },
        ],
    },
}

export const getDemoDownload = (slug) => {
    const demo = demoDownloads[slug]
    return demo?.url ? demo : null
}
