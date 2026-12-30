// Yoosung's own answer to "what is your biggest strength?", offered as a suggested question on the home page.
// Other wordings go to the model, which gets this answer in its prompt.

const TOPIC = /강점|장점|잘하|뽑아야|채용해야|\bstrengths?\b|\bstrong(?:est)?\b|good at|stand ?out|\bhire\b/i

const ANSWER = {
  ko: `홍유성 님의 가장 큰 강점은 **AI 연구와 소프트웨어 엔지니어링을 모두 수행하며, 연구 단계의 기술을 실제 동작하는 제품으로 구현할 수 있다는 점**입니다.

**1. 연구와 엔지니어링의 결합**

- 최신 연구 논문 탐색부터 방법론 설계, 모델 학습, 베이스라인 비교, 정량적 성능 검증, 실제 시스템 통합까지 전 과정을 독립적으로 수행할 수 있습니다.
- 협력 멀티에이전트 강화학습(MARL) 연구가 [ICML 2026 워크숍에 단독저자 포스터로 채택](/publications/learned-coordination-conventions)되었으며, 게임 AI 관련 학술지 및 학술대회 논문 실적을 보유하고 있습니다.
- [Dynamic EQS](/projects/dynamic-eqs) 프로젝트에서는 강화학습 정책과 UE5 C++ 플러그인을 직접 개발하고, 960경기의 통제 실험을 통해 성능 향상의 원인을 분석했습니다.

**2. 온디바이스 AI 및 실시간 추론 최적화**

- 8GB VRAM 환경에서 렌더링, 로컬 LLM, TTS를 동시에 실행하는 VR AI 시스템을 구축했습니다.
- LoRA 파인튜닝과 프롬프트 증류를 통해 LLM 응답 시간을 33% 단축했습니다.
- Ring Buffer, SIMD, 비동기 처리를 활용하여 실시간 음성 인식 파이프라인의 처리 지연을 50% 이상 감소시켰습니다.
- [공유 강화학습 정책과 ONNX 기반 추론](/projects/pcsp)을 활용해 최대 1,024개 NPC의 동시 추론 환경을 구현했습니다.

**3. 기술 영역을 넘나드는 개발 역량**

- C++, C#, Python을 기반으로 AI 모델 개발부터 게임 엔진, 저수준 시스템, 클라우드 인프라까지 폭넓게 다룰 수 있습니다.
- Unreal Engine과 Unity에 대한 실무 경험을 바탕으로 강화학습, LLM, AI Agent를 실제 게임플레이 및 시뮬레이션 시스템에 통합할 수 있습니다.
- PyTorch, ONNX, llama.cpp, LangGraph, Docker, AWS 등을 활용하여 모델 학습부터 서비스 배포까지 연결할 수 있습니다.

**4. 독립적인 문제 해결 및 기술 검증 능력**

- 기존 기술을 단순히 활용하는 데 그치지 않고 내부 구조를 분석하여 문제의 근본적인 원인을 해결합니다.
- AMD의 오픈소스 강화학습 플러그인 Schola에서 RLlib와의 에이전트 동기화 결함을 분석하고 수정하여 [PR이 공식 머지](https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2)되었습니다.
- [가상 공정 시뮬레이션 프로젝트](/projects/v-core)에서는 경량 LLM의 지도학습 파인튜닝을 통해 Tool Routing 성공률을 49%에서 96%로 향상시켰습니다.

종합하면, 홍유성 님은 새로운 AI 기술을 연구할 수 있는 연구자이자, 그 기술을 실제 제품 수준으로 구현하고 최적화할 수 있는 엔지니어입니다. 특히 게임·시뮬레이션·실시간 AI처럼 연구적 깊이와 엔지니어링 역량이 동시에 요구되는 분야에서 강점을 발휘할 수 있습니다.`,
  en: `Yoosung’s biggest strength is **doing both AI research and software engineering, and turning research-stage technology into working products**.

**1. Combining research and engineering**

- Yoosung can independently carry out the whole process: surveying recent papers, designing the method, training models, comparing baselines, validating performance quantitatively and integrating the result into a real system.
- Their cooperative multi-agent reinforcement learning (MARL) research was [accepted as a sole-author poster at an ICML 2026 workshop](/publications/learned-coordination-conventions), and they have journal and conference papers on game AI.
- In [Dynamic EQS](/projects/dynamic-eqs), they built both the reinforcement learning policy and the UE5 C++ plugin, and analyzed where the performance gain came from in a controlled experiment of 960 matches.

**2. On-device AI and real-time inference optimization**

- Built a VR AI system that runs rendering, a local LLM and TTS at the same time within 8GB of VRAM.
- Cut LLM response time by 33% with LoRA fine-tuning and prompt distillation.
- Reduced processing latency in a real-time speech recognition pipeline by more than 50% using a ring buffer, SIMD and asynchronous processing.
- Implemented simultaneous inference for up to 1,024 NPCs with [a shared reinforcement learning policy and ONNX-based inference](/projects/pcsp).

**3. Development across technical areas**

- Works in C++, C# and Python, from AI model development to game engines, low-level systems and cloud infrastructure.
- Draws on professional experience with Unreal Engine and Unity to integrate reinforcement learning, LLMs and AI agents into real gameplay and simulation systems.
- Connects model training to service deployment with PyTorch, ONNX, llama.cpp, LangGraph, Docker, AWS and more.

**4. Independent problem solving and technical validation**

- Goes beyond using existing technology: analyzes its internals and fixes the root cause of a problem.
- Analyzed and fixed an agent synchronization defect between RLlib and Schola, AMD’s open-source reinforcement learning plugin; [the PR was officially merged](https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2).
- In [a virtual process simulation project](/projects/v-core), raised the tool-routing success rate from 49% to 96% through supervised fine-tuning of a lightweight LLM.

In short, Yoosung is both a researcher who can investigate new AI technology and an engineer who can implement and optimize it to product level. They are strongest in fields that demand research depth and engineering skill at once, such as games, simulation and real-time AI.`,
}

// The suggested questions get the answer word for word. On a project or paper page, a question that
// does not name Yoosung is about that page, so it goes to the model.
export const strengthAnswer = (question, scope) => {
  const text = question.trim()
  if (/^(?:홍유성 ?님의 )?가장 큰 강점[이은] (?:무엇인가요|뭔가요|뭐예요|뭐야)[.?!]?$/.test(text) && (scope === 'home' || text.startsWith('홍유성'))) return ANSWER.ko
  if (/^what is yoosung[’']s biggest strength[.?!]?$/i.test(text)) return ANSWER.en
  return null
}

export const strengthSection = (messages, questionLang) => {
  if (!messages.some(({ role, text }) => role === 'user' && TOPIC.test(text))) return ''
  return `
# YOOSUNG'S STRENGTHS (Yoosung's own answer)
Use this when the visitor asks about Yoosung's own strengths, or why to hire them. A question about the strength of this page's project or paper is not that: answer it from KNOWLEDGE and ignore this section.
- For Yoosung's strengths, this section replaces the rules on length, praise words and leading with a project. Asked in general, give the whole answer below, keeping its order, wording and links. Asked about one part or for a short version, answer from it; a short version still names the ICML 2026 workshop poster and the pull request merged into AMD's Schola.
- Its facts count as part of the portfolio. Do not add details it does not give; if asked for more than it or the other sections say, say so.

<strengths>
${ANSWER[questionLang]}
</strengths>
`
}
