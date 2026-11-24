import koContent from '../../../content/projects/illova.ko.md?raw'
import enContent from '../../../content/projects/illova.en.md?raw'

const illova = {
    "id": 7,
    "slug": "illova",
    "title": { ko: 'ILLOVA', en: 'ILLOVA' },
    "description": {
        ko: '개성 있는 AI 친구들과 작은 별을 가꾸고 탐험하는 우주 라이프 시뮬레이션',
        en: 'A space life simulation about nurturing and exploring a little planet with AI friends',
    },
    "image": 'https://illova.app/images/hero/keyart-panorama.webp',
    "tags": ['Life Simulation', 'AI Friends', 'Space Exploration'],
    "highlightsTitle": { ko: '게임 특징', en: 'Game Features' },
    "highlights": {
        ko: ['서로 다른 성격과 기억을 가진 AI 친구들과 대화하고 관계 쌓기', '별 꾸미기, 낚시, 채굴과 제작으로 나만의 일상 만들기', '우주를 탐험하며 하나뿐인 이야기 만들어가기'],
        en: ['Talk and build relationships with AI friends with distinct personalities and memories', 'Make a life of your own through planet decorating, fishing, mining, and crafting', 'Explore space and create a story of your own'],
    },
    "content": { ko: koContent, en: enContent },
}

export default illova
