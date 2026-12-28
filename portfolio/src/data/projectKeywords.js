// Used by the chat assistant to match "which project shows skill X?" to a project.
// List only what the project page documents as done, strongest first; leave out design-only or future work.
export const FEATURED_PROJECT = 'dynamic-eqs'

// Limits the page itself states, which the assistant must mention together with the result.
// pageOnly: needed only where that detail comes up, on the project's own page.
export const projectCaveats = {
    'dynamic-eqs': {
        ko: '+439점 이득의 대부분은 학습이 찾은 평균 가중치에서 나왔고, 상황에 따라 가중치를 바꾸는 추가 이득은 재실험에서 확정하지 못함',
        en: 'most of the +439-point gain came from the learned average weights; the extra gain from changing weights in real time was not confirmed in the repeat experiment',
    },
    pcsp: {
        pageOnly: true,
        ko: '이동 실패율은 "과거 Actor 방식에서 NPC 128명일 때 44.9%"로 쓸 것. 128명까지만 측정했으므로 "128명을 넘으면", "128명만 넘어도"는 틀린 표현임',
        en: 'write the movement failure rate as "44.9% at 128 NPCs with the old Actor approach". It was measured only up to 128, so "beyond 128" or "above 128" is wrong',
    },
}

export const projectKeywords = {
    'dynamic-eqs': {
        ko: ['강화학습(RL)', '멀티 에이전트 강화학습(MAPPO)', '협동 팀 AI', 'UE5 C++ 플러그인 개발', 'EQS·전술 위치 선정', 'Gameplay Ability System(GAS)', 'Attention 관측 인코더', '커리큘럼 학습·보상 설계', 'Ray RLlib·Schola 통합', '오픈소스 기여', 'AWS·Docker 병렬 학습 환경', '통계적 실험 설계·검증'],
        en: ['Reinforcement learning (RL)', 'Multi-agent RL (MAPPO)', 'Cooperative team AI', 'UE5 C++ plugin development', 'EQS and tactical positioning', 'Gameplay Ability System (GAS)', 'Attention observation encoder', 'Curriculum learning and reward design', 'Ray RLlib and Schola integration', 'Open-source contribution', 'AWS and Docker parallel training', 'Statistical experiment design and validation'],
    },
    pcsp: {
        ko: ['강화학습(PPO)', '대규모 NPC 시뮬레이션', '페르소나·개성 있는 NPC', 'UE5 Mass Entity·C++', '성능 최적화·프로파일링(Unreal Insights)', '인스턴싱·렌더링 최적화', 'ONNX·NNE 비동기 추론', '표현 학습(InfoNCE, FiLM)', 'PyTorch', '제거 실험·연구 논문'],
        en: ['Reinforcement learning (PPO)', 'Large-scale NPC simulation', 'Persona-driven NPCs', 'UE5 Mass Entity and C++', 'Performance optimization and profiling (Unreal Insights)', 'Instancing and rendering optimization', 'ONNX/NNE asynchronous inference', 'Representation learning (InfoNCE, FiLM)', 'PyTorch', 'Ablation studies and research paper'],
    },
    'v-core': {
        ko: ['LLM 에이전트', 'LangGraph·Tool Calling', 'RAG·GraphRAG', '로컬 LLM 서빙(llama.cpp)', '파인튜닝(QLoRA SFT)', 'LLM 출력 검증·평가', '디지털 트윈·산업 시뮬레이션', 'UE5 C++·StateTree', 'Pixel Streaming', '풀스택(FastAPI, React)'],
        en: ['LLM agents', 'LangGraph and tool calling', 'RAG and GraphRAG', 'Local LLM serving (llama.cpp)', 'Fine-tuning (QLoRA SFT)', 'LLM output validation and evaluation', 'Digital twin and industrial simulation', 'UE5 C++ and StateTree', 'Pixel Streaming', 'Full stack (FastAPI, React)'],
    },
    gobt: {
        ko: ['NPC 의사결정 구조 설계', 'Behavior Tree', 'GOAP·플래닝', 'Utility AI', 'Unity·C#', 'AI 연산 최적화(시분할, 캐싱)', '메모리·GC 최적화(오브젝트 풀링)', '에디터에서 조합하는 AI 모듈(ScriptableObject)', '연구 논문'],
        en: ['NPC decision-making architecture', 'Behavior Tree', 'GOAP and planning', 'Utility AI', 'Unity and C#', 'AI compute optimization (time-slicing, caching)', 'Memory and GC optimization (object pooling)', 'Designer-composable AI modules (ScriptableObject)', 'Research paper'],
    },
    'v-vr-fps': {
        ko: ['VR 게임 개발', 'FPS 전투·데미지 시스템', '디자인 패턴(Observer, Facade, Component)', 'UE5 Blueprint', 'Behavior Tree 전투 AI', '팀 협업', '게임 전시(G-STAR)'],
        en: ['VR game development', 'FPS combat and damage system', 'Design patterns (Observer, Facade, Component)', 'UE5 Blueprint', 'Behavior Tree combat AI', 'Teamwork', 'Game exhibition (G-STAR)'],
    },
    'metaverse-iot': {
        ko: ['블록체인·DID(Hyperledger Indy)', '보안·데이터 무결성', 'IoT·MQTT 통신', '네트워크 프로토콜 설계', 'Unity·C#', '비동기 처리', '백엔드(Node.js)', '연구 논문·수상'],
        en: ['Blockchain and DID (Hyperledger Indy)', 'Security and data integrity', 'IoT and MQTT communication', 'Network protocol design', 'Unity and C#', 'Asynchronous processing', 'Backend (Node.js)', 'Research paper and awards'],
    },
    orbitparty: {
        ko: ['게임 디렉팅', '멀티플레이 게임(Photon Fusion 2)', '네트워크 동기화(호스트 권한)', 'Unity 6·C#', '물리·충돌 판정', '봇 AI(FSM, Utility AI)', '멀티플레이 자동 테스트', '캐주얼 파티 게임', '행성 배구', '오르빗 원정(협동 PvE)'],
        en: ['Game direction', 'Multiplayer game (Photon Fusion 2)', 'Network synchronization (host authority)', 'Unity 6 and C#', 'Physics and collision checks', 'Bot AI (FSM, Utility AI)', 'Automated multiplayer testing', 'Casual party game', 'Planet Volley', 'Orbit Expedition (co-op PvE)'],
    },
}
