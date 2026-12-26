import project1KoContent from '../../../content/projects/project1.ko.md?raw'
import project1EnContent from '../../../content/projects/project1.en.md?raw'

const combatGif = '/gifs/project1/spectator-demo.gif'

const project1 = {
    "id": 1,
    "slug": "dynamic-eqs",
    "title": {
        "ko": "Dynamic EQS: 강화학습으로 UE5 EQS 위치 평가 가중치 제어",
        "en": "Dynamic EQS: Controlling UE5 EQS Scoring Weights with Reinforcement Learning"
    },
    "description": {
        "ko": "MAPPO 정책으로 UE5 EQS 가중치를 제어해, 수작업 고정 가중치보다 경기 종료 점수 차를 평균 439점 높인 5대5 거점전 AI",
        "en": "A 5v5 capture-point AI whose MAPPO policy controls UE5 EQS weights, finishing 439 points higher in average score margin than hand-set weights"
    },
    "image": "/images/project1/spectator-cover.webp",
    "gif": "/gifs/project1/spectator-preview.gif",
    "heroImage": "/gifs/project1/spectator-combat.gif",
    "detailImage": combatGif,
    "detailCaption": {
        "ko": "Skyreach 5대5 시연 · 교전, NPC 선택, 3인칭 시점의 EQS 가중치 화면",
        "en": "Skyreach 5v5 demo · combat, NPC selection and live EQS weights in third person"
    },
    "detailAlt": {
        "ko": "Skyreach 거점 교전과 NPC의 EQS 가중치를 보여 주는 관전 화면",
        "en": "Combat at a Skyreach capture point and the spectator view of an NPC’s EQS weights"
    },
    "period": "2025.08 - 2026.03",
    "team": {
        "ko": "1명",
        "en": "1 person"
    },
    "role": {
        "ko": "메인 프로그래머",
        "en": "Main Programmer"
    },
    "tags": [
        "Unreal Engine 5",
        "Reinforcement Learning",
        "EQS",
        "Ray RLlib",
        "AWS"
    ],
    "github": "https://github.com/yoosunghong/Dynamic-EQS",
    "highlights": {
        "ko": [
            "수작업 고정 가중치 대비 경기 종료 점수 차 평균 +438.9점(95% 구간 +399.2 ~ +481.2), 같은 시작 조건 144개에서 101승 대 9승",
            "UE5 EQS 후보 위치 평가를 강화학습 정책의 7차원 연속 액션으로 제어하는 플러그인 구현",
            "이득의 출처를 960경기로 분리 검증: 대부분은 학습된 평균 가중치에서 나왔고, 실시간 조절의 추가 이득은 +65.9점 [+19.5, +115.0], 재실험 +23.3점 [−11.3, +55.7]으로 미확정",
            "RL-EQS 미들 레이어 구현, 에이전트 사망 시점 차이로 생기는 에피소드 정지를 고친 Schola PR #2 머지",
            "EC2 한 대에서 UE 4개를 실행하는 병렬 학습 환경과 live evaluation 파이프라인 구축"
        ],
        "en": [
            "Average final score margin +438.9 points over hand-set fixed weights (95% interval +399.2 to +481.2), with 101 wins vs. 9 over the same 144 starting conditions",
            "Built a plugin that controls UE5 EQS candidate scoring with a 7-dimensional continuous RL action space",
            "Traced the gain over 960 matches: most came from the learned mean weights, while the extra gain from per-state control is not established (+65.9 [+19.5, +115.0], repeat +23.3 [−11.3, +55.7])",
            "Built an RL-EQS middleware layer and merged Schola PR #2, fixing episode freezes when agents die at different times",
            "Set up parallel training with four UE5 processes on one EC2 instance, plus a live evaluation pipeline"
        ]
    },
    "content": {
        "ko": project1KoContent,
        "en": project1EnContent,
    }
}

export default project1
