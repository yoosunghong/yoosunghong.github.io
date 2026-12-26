import koContent from '../../../content/projects/orbitparty.ko.md?raw'
import enContent from '../../../content/projects/orbitparty.en.md?raw'

const orbitparty = {
    id: 7,
    "slug": "orbitparty",
    title: { ko: '오르빗파티 (ORBIT PARTY)', en: 'ORBIT PARTY' },
    description: {
        ko: '우주 물질로 행성을 키우고 던져 상대를 경기장 밖으로 밀어내는 최대 8인 파티 서바이벌',
        en: 'A party survival game for up to eight players. Grow planets from cosmic matter and hurl them to knock rivals out of the arena.',
    },
    image: '/images/orbitparty/cover.webp',
    detailImage: '/images/orbitparty/gameplay.webp',
    role: { ko: '메인 디렉터, 프로그래밍', en: 'Main Director, Programming' },
    tags: ['Unity 6', 'Photon Fusion 2', 'Party Brawler'],
    highlightsTitle: { ko: '게임 특징', en: 'Game Features' },
    highlights: {
        ko: [
            '우주 물질 5종을 모아 행성을 키우고, 조합에 따라 15가지 특성 활용',
            '행성을 더 키울지 바로 던질지 판단해 폭발과 넉백으로 상대를 장외로 밀어내기',
            '1대1 결투부터 최대 8인 난투까지 경기당 3~5분, AI 봇과 오프라인 연습 가능',
        ],
        en: [
            'Collect five kinds of cosmic matter to grow your planet and unlock 15 possible traits.',
            'Decide when to keep growing and when to throw, using blasts and knockback to send rivals out of bounds.',
            'Play 3–5 minute matches, from one-on-one duels to eight-player brawls, or practise offline with AI bots.',
        ],
    },
    content: { ko: koContent, en: enContent },
}

export default orbitparty
