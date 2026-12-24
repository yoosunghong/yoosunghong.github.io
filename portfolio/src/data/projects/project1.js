import project1KoContent from '../../../content/projects/project1.ko.md?raw'
import project1EnContent from '../../../content/projects/project1.en.md?raw'

const project1 = {
    "id": 1,
    "slug": "dynamic-eqs",
    "title": {
        "ko": "Dynamic EQS: 강화학습으로 UE5 EQS 위치 평가 가중치 제어",
        "en": "Dynamic EQS: Controlling UE5 EQS Scoring Weights with Reinforcement Learning"
    },
    "description": {
        "ko": "UE5 5대5 거점전에서 MAPPO 정책으로 EQS 가중치를 제어하고, 고정 가중치와 960경기로 비교",
        "en": "Controlling EQS weights with a MAPPO policy in 5v5 UE5 matches, compared with fixed weights over 960 matches"
    },
    "image": "/images/project1/archi.png",
    "gif": "/gifs/project1/project1_battle.gif",
    "detailImage": "/gifs/project1/project1_title.gif",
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
            "UE5 EQS 후보 위치 평가를 강화학습 정책의 7차원 연속 액션으로 제어",
            "동적·고정 가중치 짝 비교: 평균 고정값 대비 첫 실험 +65.9점 [+19.5, +115.0], 재실험 +23.3점 [−11.3, +55.7]으로 우열을 단정할 수 없음",
            "RL-EQS 미들 레이어 구현, 에이전트 사망 시점 차이로 생기는 에피소드 정지를 고친 Schola PR #2 머지",
            "EC2 한 대에서 UE 4개를 실행하는 병렬 학습 환경과 live evaluation 파이프라인 구축"
        ],
        "en": [
            "Controlled UE5 EQS candidate scoring with a 7-dimensional continuous RL action space",
            "Paired dynamic vs. mean fixed weights: +65.9 points [+19.5, +115.0] at first, +23.3 [−11.3, +55.7] in the repeat, so neither is established as better",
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
