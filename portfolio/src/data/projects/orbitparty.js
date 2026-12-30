import koContent from '../../../content/projects/orbitparty.ko.md?raw'
import enContent from '../../../content/projects/orbitparty.en.md?raw'

const orbitparty = {
    id: 7,
    "slug": "orbitparty",
    title: { ko: '오르빗파티 (ORBIT PARTY)', en: 'ORBIT PARTY' },
    description: {
        ko: '행성을 키워 던지고 상대를 장외로 밀어내는 3인칭 파티 액션 게임. 최대 8인 대전과 1~4인 협동 원정을 즐길 수 있습니다.',
        en: 'Grow planets and hurl them at rivals in this third-person party game for up to eight players. Take on co-op missions solo or with up to three teammates.',
    },
    image: '/images/orbitparty/cover.webp?v=4c202d31',
    gif: '/gifs/orbitparty/growth.gif?v=9fc71b95',
    detailImage: '/images/orbitparty/gameplay.webp?v=46eb62be',
    detailAlt: {
        ko: '라군 링의 중앙 구멍 옆에서 용암 행성을 든 상대와 다른 선수들에게 둘러싸인 플레이어',
        en: 'A player beside the central opening in Lagoon Ring, surrounded by rivals including one with a lava planet',
    },
    detailCaption: {
        ko: '라군 링의 8인 개인전. 바깥으로 밀어내거나 중앙 구멍에 빠뜨려 상대를 탈락시킬 수 있습니다.',
        en: 'Eight-player free-for-all on Lagoon Ring. Knock opponents over the outer edge or through the opening in the middle.',
    },
    period: { ko: '2026.11 ~ 진행 중', en: '2026.11 - Present' },
    role: { ko: '메인 디렉터, 프로그래밍', en: 'Main Director, Programming' },
    tags: ['Unity 6', 'C#', 'Photon Fusion 2'],
    highlightsTitle: { ko: '게임 특징', en: 'Game Features' },
    highlights: {
        ko: [
            '우주 물질 6종을 모은 비율에 따라 행성에 특성 하나가 생깁니다. 같은 물질로 특성을 최대 5레벨까지 강화할 수 있습니다.',
            '작은 행성을 들 때는 태클을 쓸 수 있고, 최대 크기까지 키우면 거대 행성을 내려찍을 수 있습니다.',
            '개인전·팀전·결투, 행성 배구, 오르빗 원정을 즐기거나 오프라인에서 AI 봇과 연습할 수 있습니다.',
        ],
        en: [
            'The mix of six types of matter determines the odds of each planet trait. Collect more of the matching material to upgrade that trait to level 5.',
            'Carry a small planet to keep your tackle, or grow it to full size for a giant slam.',
            'Play free-for-all, team battles, duels, Planet Volley or Orbit Expedition, or practice offline with bots.',
        ],
    },
    content: { ko: koContent, en: enContent },
}

export default orbitparty
