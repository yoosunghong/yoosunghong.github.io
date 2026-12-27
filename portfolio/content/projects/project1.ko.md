* * *

### 게임 안에서 보는 EQS 가중치

경기를 보면서 NPC의 판단 근거를 바로 확인할 수 있는 관전 화면입니다. NPC를 클릭하면 체력, 목표 거점, 현재 EQS 가중치 7개가 나타나고, 3인칭으로 따라가면서 가중치가 바뀌는 모습을 볼 수 있습니다.

<div class="project-media-grid">
<figure class="project-media"><img src="/gifs/project1/spectator-select.gif" alt="NPC를 클릭하자 머리 위 홀로그램과 하단 정보창이 나타나는 장면" width="640" height="360" loading="lazy"><figcaption>NPC 선택 · 체력, 목표, 현재 가중치</figcaption></figure>
<figure class="project-media"><img src="/gifs/project1/spectator-third.gif" alt="NPC를 3인칭으로 따라가며 가중치를 보는 장면" width="640" height="360" loading="lazy"><figcaption>3인칭 시점 · 오른쪽 아래가 실시간 가중치</figcaption></figure>
<figure class="project-media"><img src="/gifs/project1/spectator-capture.gif" alt="점령이 진행되며 바닥 레이저가 파란색으로 채워지는 장면" width="640" height="360" loading="lazy"><figcaption>거점 점령 · 테두리가 진행도만큼 팀 색으로 채워짐</figcaption></figure>
<figure class="project-media"><img src="/gifs/project1/spectator-combat.gif" alt="블루팀과 레드팀이 교전하는 장면" width="640" height="360" loading="lazy"><figcaption>교전 · 사격과 회복</figcaption></figure>
</div>

* * *

### Skyreach에서 비교한 두 이동 경로

왼쪽 경기의 블루팀은 역할별 수동 고정값(H), 오른쪽은 학습한 정책이 매번 출력하는 동적 가중치(D)를 씁니다. 게임 안의 팀 비교 화면을 그대로 녹화했으며, 두 경기의 같은 Strike를 따라갑니다. 아래 막대는 이 캐릭터가 받은 가중치 7개를 −1에서 +1까지 같은 눈금으로 보여 줍니다.

<figure class="project-media comparison-replay combat-replay"><video controls muted playsinline preload="none" width="1920" height="1080" aria-label="Skyreach에서 비교한 두 이동 경로" poster="/images/project1/spectator-compare.webp" src="/videos/project1/spectator-compare.mp4"><a href="/videos/project1/spectator-compare.mp4">Skyreach에서 비교한 두 이동 경로</a></video><figcaption><button type="button" data-video-time="9">00:09 같은 Strike의 위치 비교하기</button>영상 9초에 왼쪽 Strike는 이미 거점 E 안에 있고, 오른쪽 Strike는 아직 벽 뒤에 있습니다. 두 팀 모두 E를 점령하며, 이 구간의 득점은 거의 같습니다. 왼쪽 막대는 고정돼 있고 오른쪽 막대는 결정할 때마다 바뀝니다.</figcaption></figure>

두 경기는 초기 위치와 역할, 상대 난이도가 같고 상대 AI의 판단 간격은 다릅니다. 시연 장면은 모두 공격·회복을 수정한 뒤 Skyreach에서 촬영했으며, 아래 Crosscourt 실험의 성과를 측정하는 데 쓰지 않았습니다.

* * *

### Crosscourt에서 블루팀이 고른 이동 지점

블루팀 다섯 명에게 1번부터 5번까지 번호를 붙였습니다. **각 번호와 선으로 이어진 작은 점이 EQS가 고른 다음 이동 지점입니다.** 왼쪽은 역할마다 미리 정한 가중치로, 오른쪽은 학습한 정책이 매번 계산한 가중치로 후보 지점에 점수를 매겼습니다.

<figure class="project-media comparison-replay"><video controls muted playsinline preload="none" width="1600" height="1040" aria-label="Crosscourt에서 고정 가중치와 동적 가중치로 고른 블루팀 다섯 명의 이동 지점" poster="/images/project1/decisions-ko.webp" src="/videos/project1/decisions-ko.mp4"><a href="/videos/project1/decisions-ko.mp4">Crosscourt 이동 지점 비교 영상</a></video><figcaption><button type="button" data-video-time="18">00:18 3번 Support가 고른 지점 비교</button>Crosscourt · r1 B08E6 · 첫 48초를 2배속으로 재구성했습니다. 아래 막대는 흰색으로 표시한 3번 Support의 EQS 가중치입니다.</figcaption></figure>

**두 경기 모두 3번 Support가 E를 맡았습니다.** 영상 18초(경기 36초)에 왼쪽 3번은 다른 네 명과 함께 중앙 거점 C 근처를 골랐습니다. 오른쪽에서는 1·2번이 B 쪽을, 4·5번이 D 쪽을 고르는 동안 3번은 C와 E 사이의 엄폐물 옆을 골랐습니다.

r1 본실험에서 같은 배치로 시작한 144쌍 중 두 방식의 최종 점수 차이(D−H)가 중앙값에 가장 가까운 한 쌍을 골랐습니다. 경기 시간은 로그에 1초 단위로 남아 있어, 그 사이에 내린 결정은 시간순으로 같은 간격을 두고 표시했습니다.

이 영상과 아래 실험 결과는 공격·회복 버그를 고치기 전의 기록입니다. r1과 r2 전 경기에서 처치 점수가 0점이어서 교전이 없었을 가능성이 큽니다.

* * *

### 개요 (Overview)

-   **문제:** UE5의 EQS는 후보 위치에 점수를 매겨 이동할 곳을 고릅니다. 점수 가중치는 사람이 정한 상수라서, 역할마다 좋은 값을 손으로 찾아야 합니다.
-   **해결:** 5대5 거점 점령전에서 MAPPO로 학습한 정책이 7개 가중치를 출력하고, EQS가 후보 위치 48개를 평가해 이동을 실행합니다. 이 구조를 Dynamic EQS 플러그인으로 만들었습니다.
-   **결과:** 수작업 고정 가중치보다 경기 종료 점수 차가 평균 **438.9점** 높았습니다(95% 구간 +399.2 ~ +481.2, 600점 선취 경기). 같은 시작 조건 144개에서 학습 정책은 **101승 43패**, 수작업 고정값은 **9승 135패**였습니다.
-   **이득의 출처:** 이득의 대부분은 학습된 평균 가중치를 고정해도 재현됐습니다. 상황에 따라 바꾸는 추가 이득은 첫 실험 +65.9점(+19.5 ~ +115.0), 재실험 +23.3점(−11.3 ~ +55.7)으로 확정하지 못했습니다.
-   **구현 범위:** UE5 C++ 플러그인, GAS 전투, Schola(gRPC)와 RLlib 연동, Attention 정책, EC2 한 대에서 UE 4개를 병렬 실행하는 학습 파이프라인까지 1인으로 구현했습니다. 이 과정에서 고친 Schola 결함은 [PR #2](https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2)로 머지됐습니다.

학습하지 않은 맵 하나에서 스크립트 AI를 상대로, 체크포인트 하나를 평가한 결과입니다. 수작업 고정값은 스크립트 AI가 쓰는 역할별 상수이며, 최적화한 값은 아닙니다.

---

### 주요 결과

#### 고정 가중치와 동적 가중치 비교

##### 주요 내용

같은 시작 조건에서 세 방식을 짝지어 비교했습니다. 학습 정책의 동적 가중치(D)는 수작업 고정값(H)보다 종료 점수 차가 **+438.9점(95% 구간 +399.2 ~ +481.2)** 높았습니다. 정책 출력의 역할별 평균을 고정한 값(M)도 H보다 약 373점 높아, 이득의 대부분은 학습이 찾아낸 가중치 자체에서 나왔습니다.

상황에 따라 가중치를 바꾸는 추가 이득(D − M)은 첫 실험(r1)에서 **+65.9점(+19.5 ~ +115.0)**, 새 시드의 재실험(r2)에서 **+23.3점(−11.3 ~ +55.7)** 이었습니다. r2의 구간이 0을 포함하므로 이 추가 이득은 확정하지 못했습니다.

##### 학습한 점

한 번의 실험에서 구간이 0을 벗어나도 새 시드로 다시 확인해야 하며, 분석 기준을 경기 전에 고정해야 결과를 그대로 받아들일 수 있다는 점을 배웠습니다.

#### Schola 기반 강화학습 환경

##### 주요 내용

언리얼엔진 5를 지원하는 강화학습 플러그인인 Schola(gRPC)와 Ray RLlib 사이에 재사용 가능한 RL-EQS 미들 레이어를 구현하고, 플러그인의 결함을 수정한 [Schola PR #2](https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2)가 2026-06-01에 머지되었습니다. 에이전트마다 사망 시점이 다르면 에피소드가 정지하는 문제였습니다. UE에서 종료 상태를 보존하고, Python에서 이미 종료한 에이전트의 반환값을 제외하고, 다음 리셋의 새 관측을 보존하는 순서로 해결했습니다. 이 프로젝트는 Schola 2.0.1을 사용했고, PR은 2.1.1 기준으로 리베이스했습니다.

##### 학습한 점

Unreal 환경을 RL 학습 루프에 연결할 때는 액션, 관측, 보상뿐 아니라 agent별 종료 상태까지 step contract로 명확히 관리해야 한다는 점을 배웠습니다.

#### Attention 기반 관계 인식

##### 주요 내용

에이전트가 아군·적·거점 사이의 공간 관계를 관측 인코더에서 읽도록 개선했습니다. 가중치를 매 스텝 바꾸는 두 **동적** 모델의 구조 비교(Cross-only 대 Self+Cross, 각 66 iteration 학습, 24경기, 단일 학습·평가 세션)에서 Self-Attention을 추가한 모델은 최근접 거점 분산도가 **0.318 → 0.454** 로 높았고, 5명 모두 같은 거점이 최근접인 스텝은 **46.5% → 16.0%** 로 적었습니다. 승리는 3/24 대 7/24로, 이 차이만으로 효과를 확정할 수 없습니다. 고정 가중치와의 비교는 위의 별도 실험입니다.

##### 학습한 점

어텐션은 협동 행동을 자동으로 완성하는 장치가 아니라, 정책이 행동을 결정하기 전에 팀 배치와 공간 맥락을 더 정확히 해석하도록 돕는 인코더 설계임을 확인했습니다.

#### 커리큘럼 학습

##### 주요 내용

Scripted AI를 Basic, Standard, Aggressive 3단계 티어로 구성하고 승률 임계값(현재 코드 기준 55%, 65%)을 넘으면 승격하는 구조를 적용했습니다. 2.5M 타임스텝 학습 동안 훈련 중 집계한 승률이 0%에서 약 70%까지 올랐습니다. 이 값은 훈련 곡선이며, 체크포인트를 따로 평가한 승률이 아닙니다.

##### 학습한 점

초기부터 어려운 상대나 self-play를 적용하면 학습 신호가 불안정해지므로, 난이도를 점진적으로 올리는 커리큘럼이 게임 규칙 학습과 정책 안정화에 중요하다는 점을 확인했습니다.

#### MAPPO 멀티 에이전트 학습

##### 주요 내용

Strike, Vanguard, Support 역할별 독립 actor와 shared centralized critic을 사용하는 MAPPO 학습 환경을 구성하고 체크포인트간 승률 비교 스크립트를 구현하였습니다.

##### 학습한 점

멀티 에이전트 환경에서는 단일 보상 스칼라만으로 협동을 설명하기 어렵고, 역할별 정책, 중앙 critic, 체크포인트 평가 루프를 함께 설계해야 학습 품질을 추적할 수 있다는 점을 배웠습니다.

#### GAS 기반 전투 환경

##### 주요 내용

UE5 Gameplay Ability System을 기반으로 Strike의 원거리 전투, Vanguard의 근접 교전, Support의 치유 행동을 구성하고, 접근, 거점, 전투 보상을 매 스텝 계산하는 전투-RL 보상 파이프라인을 구현했습니다.

##### 학습한 점

강화학습 환경의 보상은 추상 수식만으로 설계하기보다 실제 전투 시스템의 데미지, 치유, 위치, 역할 제약과 연결해야 에이전트 행동이 게임플레이 의도와 맞아진다는 점을 배웠습니다.

#### AWS 클라우드 병렬 학습

##### 주요 내용

UE5 Linux 빌드를 S3에 적재하고 Docker 기반 학습 스크립트를 EC2에서 실행하는 파이프라인을 구축했습니다. 실제 학습은 EC2 한 대에서 UE 4개를 병렬로 실행했습니다. Terraform과 Ray 기반 다중 노드 구성은 확장 설계이며, 다중 노드로 학습한 결과는 없습니다.

##### 학습한 점

Unreal 기반 RL은 로컬 단일 인스턴스만으로 반복 속도가 부족하므로, 빌드 배포, 체크포인트 동기화, 원격 평가를 포함한 인프라 설계가 중요하다는 점을 배웠습니다.

---

### 시스템 아키텍처 (System Architecture)

<figure class="project-media"><img src="/images/project1/archi.png" alt="Fig 1. 시스템 아키텍처 및 계층적 포지셔닝 워크플로우" loading="lazy"><figcaption>Fig 1. 시스템 아키텍처 및 계층적 포지셔닝 워크플로우</figcaption></figure>

* * *

### 기술 스택 (Tech Stack)

<figure class="project-media"><img src="/images/project1/teckstack.png" alt="" loading="lazy"></figure>

* * *

### 훈련 환경 (Training Environment)

**5 vs 5 팀 기반 거점 점령전**으로, 맵 상에 5개의 거점(Capture Point)이 배치됩니다. 더 많은 거점을 점령·유지하여 목표 점수를 먼저 달성하는 팀이 승리합니다.


#### 클래스 역할 설계

각 에이전트는 매 에피소드마다 **Strike / Vanguard / Support** 클래스를 부여받습니다. 클래스마다 요구되는 포지셔닝 전략이 근본적으로 다르므로, 각 클래스에 **독립된 정책 네트워크**를 할당하고, 역할에 특화된 보상 함수를 적용했습니다.

아래 GIF는 Skyreach 맵에서 각 클래스의 대기 동작을 보여 줍니다.

<div class="project-media-grid role-clips">
<figure class="project-media"><img src="/gifs/project1/strike.gif" alt="Strike 대기 동작" width="384" height="432" loading="lazy"><figcaption>Strike · 원거리 공격</figcaption></figure>
<figure class="project-media"><img src="/gifs/project1/vanguard.gif" alt="Vanguard 대기 동작" width="384" height="432" loading="lazy"><figcaption>Vanguard · 전열 방어</figcaption></figure>
<figure class="project-media"><img src="/gifs/project1/support.gif" alt="Support 대기 동작" width="384" height="432" loading="lazy"><figcaption>Support · 아군 회복</figcaption></figure>
</div>

| 클래스 | 역할 | 핵심 포지셔닝 목표 |
| --- | --- | --- |
| **Strike** | 원거리 딜러 | 적 거점 접근 + 사거리 유지 |
| **Vanguard** | 근접 탱커 | 전열 유지 + 근접 교전 |
| **Support** | 후방 힐러 | 부상 아군 추적 + 후방 포지션 |

* * *

#### 커리큘럼 티어 시스템

**3단계 난이도 티어**(1=Basic, 2=Standard, 3=Aggressive)로 나눈 스크립트 AI를 상대로 학습합니다. 상대는 하드코딩된 EQS 가중치를 사용합니다. 제한 시간 전에 끝난 에피소드의 승률이 5 iteration 연속 임계값 이상이면 다음 티어로 승격합니다. 현재 코드에서 최종 상대는 Scripted Tier 3입니다.

| 티어 전환 | 승격 임계값(현재 코드) |
| --- | --- |
| Tier 1 → 2 | 승률 55% 이상 |
| Tier 2 → 3 | 승률 65% 이상 |

> **과거 설정과의 구분:** 초기 실험에서는 25%·40% 임계값, 셀프 플레이, ONNX 추론 에이전트와 스크립트 AI의 3:2 혼합도 시도했습니다. 현재 코드에는 이 설정이 없으며, 각 설정을 사용한 시기와 실험은 현재 소스만으로 확정할 수 없습니다.

티어 정보는 `scripted_ai_config.json`에 기록되며, UE5에서 다음 에피소드 리셋 시 자동으로 적용합니다.

* * *

#### 관측 공간

226-dim 엔티티 중심(Entity-Centric) 벡터입니다(자신 7 + 아군 72 + 적 64 + 거점 56 + 마스크 24 + 역할 3). 중앙 Critic용 전역 상태 71차원을 더한 학습 입력은 297차원입니다. 아군·적·거점을 고정 크기 슬롯 토큰으로 인코딩하고, 패딩 마스크를 별도로 제공해 중앙 Attention이 유효 엔티티만 처리하도록 합니다.

##### **에이전트 입력 상태(State) 구성표**

| Index | Dim | 토큰 내용 | 정규화 및 상세 설명 |
| --- | --- | --- | --- |
| **\[0 : 7\]** | 7 | 자신 토큰 | 위치/7500(3) + 속도/600(3) + 체력(1) |
| **\[7 : 79\]** | 72 | 아군 토큰 (8×9) | 상대 위치/8000(3) + 체력(1) + 체력 변화량(1) + 생존 여부(1) + 클래스 원-핫(3) |
| **\[79 : 143\]** | 64 | 적 토큰 (8×8) | 상대 위치/8000(3) + 체력(1) + 가시성(1) + 클래스 원-핫(3) |
| **\[143 : 199\]** | 56 | 거점 토큰 (8×7) | 상대 위치/15000(2) + 높이/1000(1) + 점유(1) + 점령 진행도(1) + 할당 여부(1) + 전략적 가치(1) |
| **\[199 : 207\]** | 8 | 아군 마스크 | 0=유효, 1=패딩 |
| **\[207 : 215\]** | 8 | 적 마스크 | 0=유효, 1=패딩 |
| **\[215 : 223\]** | 8 | 거점 마스크 | 0=유효, 1=패딩 |
| **\[223 : 226\]** | 3 | 클래스 원-핫 | \[strike, vanguard, support\] |
| **TOTAL** | **226** |  |  |

> **마스크 처리:** Python 정책의 `_safe_mask()`는 모든 슬롯이 패딩일 때 슬롯 0을 강제 언마스크하여 중앙 Attention의 NaN을 방지합니다. 마스크 임계값은 `> 0.5` (float 비교)로, `0.0=유효 / 1.0=패딩` 의미론을 보존합니다.

* * *

#### 액션 공간

정책 네트워크의 출력은 **7-dim Continuous Box Action**입니다. 각 차원은 EQS 쿼리의 개별 테스트에 대응하는 가중치 파라미터로, EQS가 48개 후보 위치를 평가할 때 각 테스트의 기여도를 동적으로 조절합니다.

| Index | 파라미터 이름 | 범위 | 역할 설명 |
| --- | --- | --- | --- |
| **\[0\]** | `EnemyObjectiveProximity` | \[-1, 1\] | 적 거점 방향 이동 욕구 (양수: 접근, 음수: 회피) |
| **\[1\]** | `AllyObjectiveProximity` | \[-1, 1\] | 아군 거점 방어 욕구 (양수: 귀환, 음수: 전진) |
| **\[2\]** | `CoverDensity` | \[-1, 1\] | 엄폐물 밀집 지역 선호도 (양수: 엄폐 우선, 음수: 개방 지형 선호) |
| **\[3\]** | `EnemyVisibility` | \[-1, 1\] | 적 가시선 유지 욕구 (양수: 시야 확보, 음수: 은폐) |
| **\[4\]** | `AllyProximity` | \[-1, 1\] | 아군 근접 유지 욕구 (양수: 뭉침, 음수: 분산) |
| **\[5\]** | `CombatRange` | \[-1, 1\] | 선호 교전 거리 조절 (양수: 원거리 유지, 음수: 근접 추구) |
| **\[6\]** | `AssignedBaseProximity` | \[-1, 1\] | 할당 거점 방향 인력 (양수: 할당 거점 접근, 음수: 이탈) |
| **TOTAL** | **7-dim** | **\[-1, 1\]** | `FDEEQSWeightParameters` |

정책 네트워크의 출력 레이어는 `tanh` 활성화를 사용하여 각 가중치를 자연스럽게 \[-1, 1\] 범위로 제한합니다. 전달받은 7개 가중치는 프레임워크를 통해 EQS 쿼리 파라미터로 주입되고, EQS는 이를 바탕으로 48개 후보 위치에 대한 종합 점수를 산출하여 최적 이동 목표를 결정합니다.

※ 향후에는 Continous 대신 Discrete를 사용하여 액션 스페이스 최적화를 고려할 예정입니다.

* * *

#### 보상 구조

세 역할은 서로 다른 보상으로 학습합니다. Strike는 거점 접근·점령과 원거리 유지, Vanguard는 거점 접근·점령과 근접 교전, Support는 부상 아군 추적·치유와 후방 위치 유지에 보상을 받습니다.

<details class="project-fold">
<summary>역할별 보상 상세와 의사코드 (Strike / Vanguard / Support)</summary>

##### S T R I K E

목표는 원거리에서 높은 데미지를 유지하며 거점을 점령하는 것입니다. 적 거점까지의 거리 감소분에 비례한 접근 보상을 매 스텝 부여하고, 거점 반경 내 진입 시 추가 존재 보너스를 부여합니다. 적과 너무 가까운 경우 원거리 역할 이탈 페널티가 부과됩니다.

**Strike reward (per step)**

```cpp
reward = 0
if distance_to_target_base decreased:
    reward += approach_reward * delta_distance
if agent inside target_base radius:
    reward += zone_presence_bonus
if base just captured:
    activate momentum_bonus for PostCaptureMomentumDuration steps
    reward += capture_bonus
if momentum active:
    reward += momentum_bonus  # encourages moving to next base
if distance_to_enemy < MinCombatRange:
    reward -= too_close_enemy_penalty  # ranged: maintain combat distance
```

* * *

##### V A N G U A R D

목표는 전열에서 근접 전투를 수행하며 거점을 점령하는 것입니다. 적 거점 접근 및 점령 방식은 Strike와 동일하게 적용됩니다. 거점 내에서 근접 사거리에 적이 있을 때 추가 근접 보너스가 지급되어, 전선을 유지하며 적과 밀착하는 행동을 강화합니다.

**Vanguard reward (per step)**

```cpp
reward = 0
if distance_to_target_base decreased:
    reward += approach_reward * delta_distance
if agent inside target_base radius:
    reward += zone_presence_bonus
    if enemy within melee range:
        reward += melee_range_bonus  # frontline tank: reward close engagement
if base just captured:
    activate momentum_bonus for PostCaptureMomentumDuration steps
    reward += capture_bonus
if momentum active:
    reward += momentum_bonus
```

* * *

##### S U P P O R T

목표는 데미지가 심한 아군을 추적하고 치유하며 후방 포지션을 유지하는 것입니다. 매 스텝 부상 아군 탐색을 수행하되, 잦은 타겟 전환으로 인한 진동 행동을 막기 위해 5스텝 캐시를 적용합니다. Support를 제외한 아군 뒤편에 위치하면 후방 포지셔닝 보너스를 받습니다.

**Support reward (per step)**

```cpp
reward = 0
if staleness_counter >= 5 or no cached_target:
    cached_target = ally with lowest health
    staleness_counter = 0
else:
    staleness_counter++

if distance_to_cached_target decreased:
    reward += approach_reward * delta_distance
if heal applied to ally:
    reward += heal_reward * heal_amount
if agent positioned behind cached_target (rear arc):
    reward += rear_positioning_bonus
if cached_target.health < threshold and agent attempted kill:
    reward -= role_deviation_penalty
```

</details>

* * *

#### 팀 보상 믹싱 (Team Reward Mixing — MAPPO Cooperative Signal)

팀 기반의 환경에서 협동성을 강화하기 위해 개인 보상과 팀 평균 보상을 혼합하는 방식을 도입했습니다.

<img src="/formula/project1/final_reward_formula.svg" class="project-math-svg" alt="팀 보상 믹싱 수식">

| 파라미터 | 값 | 설계 의도 |
| --- | --- | --- |
| `TeamRewardMixingRatio` (α) | **0.2** | 개인 역할 최적화를 주 신호로 유지하되, 팀 협동 신호를 20% 혼합하여 과도한 이기적 행동 방지 |

초반 학습에서 각 역할의 기초 행동(포지셔닝, 사거리 유지 등)을 먼저 수렴시킨 후 팀 협동 행동이 학습되도록 α = 0.2로 설정하였습니다.

팀 평균은 자신을 제외한 동일 팀 에이전트들의 `LastIndividualStepReward` 평균값이며, 팀원이 1명일 경우 믹싱은 자동으로 비활성화됩니다. 이 계산은 `DERewardSubsystem.cpp`의 `CalculateStepReward()` 함수에서 역할별 보상 산출 직후 매 스텝 적용됩니다.

* * *

#### UE5 → Python 보상 파이프라인 (Reward Pipeline)

보상은 **C++ (UE5)** 에서 계산되고 **Python (RLlib)** 에서 정규화된 후 PPO 업데이트에 사용됩니다.

<figure class="project-media"><img src="/images/project1/rewardpipeline.png" alt="Fig 2. 보상 파이프라인" loading="lazy"><figcaption>Fig 2. 보상 파이프라인</figcaption></figure>

**단계별 흐름:**

1.  **C++ 보상 계산:** `DERewardSubsystem`이 매 스텝 역할별 보상(접근, 거점, 전투 등)을 계산하고, 팀 보상 믹싱(80:20)을 적용한 뒤 `RewardScale`/`Clamp`으로 1차 정규화합니다.
2.  **gRPC 전송:** Schola 플러그인이 보상을 gRPC를 통해 Python 환경(`DEEntityCentricEnv`)으로 전달합니다.
3.  **Python 정규화:** `process_reward()`가 `reward_scale=0.01`로 스케일링하고 `±5.0`으로 클리핑하여 PPO 학습 안정성을 확보합니다.
4.  **Dual Critic 평가:** `EntityCentricRLlibModel`의 value function이 학습 가능한 혼합 계수(α, sigmoid 초기값 0.5)를 사용하여 V\_local(226-dim 에이전트 관찰 기반 attention critic)과 V\_central(71-dim 글로벌 팀 상태 기반 MLP critic)을 결합합니다. 세 역할 정책이 centralized critic을 공유합니다.

* * *

### 주요 기능 (Key Features)

#### 1\. Dynamic-EQS Plugin

**DynamicEQS**는 Schola 플러그인을 기반으로 하는 **재사용 가능한 UE5 전용 RL-EQS 통합 레이어**입니다. DynamicEQS를 사용하는 게임 프로젝트는 Schola의 저수준 gRPC/ONNX 처리를 직접 다루지 않고 EQS 특화 추상 클래스만 상속하면 됩니다.

DynamicEQS의 주요 클래스는 4가지로, **환경**, **에이전트**, **액션**, **관찰**을 담당합니다. Schola와 게임 프로젝트의 미들 계층에서 EQS 가중치를 설정하고 정책 네트워크와 매핑해주는 역할을 합니다.

<figure class="project-media"><img src="/images/project1/pluginarchi.png" alt="Fig 3. 플러그인 계층 구조. 붉은 박스가 실제 구현한 부분입니다" loading="lazy"><figcaption>Fig 3. 플러그인 계층 구조. 붉은 박스가 실제 구현한 부분입니다</figcaption></figure>

<figure class="project-media"><img src="/images/project1/InferenceLoop.png" alt="Fig 4. 학습/추론 런타임 데이터 플로우" loading="lazy"><figcaption>Fig 4. 학습/추론 런타임 데이터 플로우</figcaption></figure>

* * *

#### EQS 가중치 주입

정책 네트워크의 출력(7-dim Box action)이 실제 EQS 쿼리 파라미터로 주입되는 전체 흐름은 다음과 같습니다.

**에디터 설정**

1.  에이전트에 `UDynamicEQSExecutor` 컴포넌트를 추가합니다.
2.  `WeightParamNames` 배열에 EQS Query의 각 테스트에서 사용하는 파라미터 이름을 순서대로 입력합니다 (예: `EnemyObjectiveProximity`, `AllyObjectiveProximity`, …).
3.  `UDEScholaAgent` 컴포넌트에서 `Actuator`로 `UDETacticalParameterActuator`를 지정합니다.

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/eqs1.png" alt="Fig 5. DynamicEQSExecutor 컴포넌트" loading="lazy"><figcaption>Fig 5. DynamicEQSExecutor 컴포넌트</figcaption></figure><figure class="project-media"><img src="/images/project1/eqs2.png" alt="Fig 6. EQS 에셋 구성" loading="lazy"><figcaption>Fig 6. EQS 에셋 구성</figcaption></figure></div>

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/eqsdebug1.png" alt="Fig 7. EQS Debugging 1" loading="lazy"><figcaption>Fig 7. EQS Debugging 1</figcaption></figure><figure class="project-media"><img src="/images/project1/eqsdebug2.png" alt="Fig 8. EQS Debugging 2" loading="lazy"><figcaption>Fig 8. EQS Debugging 2</figcaption></figure></div>

**EQS Parameter Injection**

```cpp
// DynamicEQSExecutor.cpp — EQS 파라미터 주입
void UDynamicEQSExecutor::ApplyWeightsToRequest(FEnvQueryRequest& Request) const
{
    for (int32 i = 0; i < Weights.Num(); ++i)
    {
        const FName ParamName = (WeightParamNames.IsValidIndex(i) && !WeightParamNames[i].IsNone())
            ? WeightParamNames[i]
            : FName(*FString::Printf(TEXT("Weight%d"), i));
        Request.SetFloatParam(ParamName, Weights[i]);
    }
}
```

#### 평가 모드 (Evaluation Mode)

학습 중 저장된 체크포인트의 성능을 ScriptedAI 대전을 통해 정량적으로 검증하는 **Live Evaluation** 파이프라인(`eval_live.py`)입니다.

UE5에 2개의 서브 환경을 동시 연결하여 두 개의 체크포인트(`best`, `latest`)를 병렬로 평가합니다. 에피소드 결과를 `win / loss / draw / timeout`으로 분류하고, 50회 에피소드 기준 승률을 `eval_results_<timestamp>.json`으로 저장합니다.

<figure class="project-media"><img src="/images/project1/eval.png" alt="Fig 9. 모델 평가 결과" loading="lazy"><figcaption>Fig 9. 모델 평가 결과</figcaption></figure>

* * *

#### FInstancedStruct를 활용한 게임 로직 디커플링

플러그인이 게임 전용 타입(`AssignedBaseIndex` 등)을 직접 멤버로 갖지 않도록, `FInstancedStruct`로 외부 파라미터를 불투명하게 보관합니다.

플러그인이 게임 모듈에 대한 **컴파일 타임 의존성**을 가지면 다른 프로젝트에서 재사용이 불가능해지므로, 런타임 타입 정보를 보존하면서 모듈 간 의존성을 끊는 방법이 필요했습니다. `void*`는 타입 안전성이 없고, 인터페이스 패턴(`IExternalContext`)은 게임 측에 구현을 강제하여 플러그인 자체의 독립성을 훼손합니다. UE5의 `FInstancedStruct`는 USTRUCT 메타데이터를 보존하면서 불투명 저장이 가능해 이 요구사항에 부합했습니다.

**DynamicEQSAgentComponent.h**

```cpp
UPROPERTY(BlueprintReadWrite)
FInstancedStruct ExternalParams;  // 어떤 USTRUCT도 저장 가능

// DETacticalParameterActuator.cpp — 사용 시점에 게임 타입으로 캐스팅
const FDEAgentExternalContext* Ctx =
    AgentComponent->ExternalParams.GetPtr<FDEAgentExternalContext>();
if (Ctx)
    Weights.AssignedBaseProximity = ComputeBaseProximityWeight(Ctx->AssignedBaseIndex);
```

이 패턴 덕분에 플러그인은 게임 헤더를 전혀 포함하지 않으며, 다른 프로젝트에서 그대로 재사용할 수 있습니다.

* * *

#### 2\. MAPPO (Multi-Agent PPO)

MAPPO(Multi-Agent PPO)를 채택하여 Continuous 액션 스페이스를 처리하고, Intra-Set Self Attention + Cross Attention을 통해 중앙 집중식으로 신뢰 할당 문제(Credit Assignment Problem)를 해결하고자 했습니다.

**중앙집중식 Critic (Centralized Critic)** — 71-dim 전역 팀 상태(아군 5명 위치·체력·전략 + 적 5명 위치·신뢰도 + 맵 상태)를 입력받아 팀 전체의 가치를 추정합니다. 개별 에이전트 관측만으로는 알 수 없는 팀-레벨 정보(아군 분포, 전체 거점 점령 상황 등)를 Critic이 직접 참조하므로 Advantage 추정의 분산이 감소합니다.

* * *

#### Dual Value Estimation

각 `EntityCentricRLlibModel`은 로컬 Critic(`V_local`, 226-dim 에이전트 관측)과 중앙 Critic(`V_central`, 71-dim 전역 상태)을 학습 가능한 혼합 계수 α로 결합합니다.

<img src="/formula/project1/agent_obs_formula.svg" class="project-math-svg" alt="Dual Value Estimation 수식">

α는 `sigmoid(_value_mix_logit)`로 초기화되며(초기값 0.5), 학습을 통해 각 역할에 최적인 로컬/전역 비중을 자동으로 결정합니다.

* * *

#### Self-Attention의 역할

Actor의 인코더에서 아군·적·거점 각 엔티티 그룹에 Intra-Set Self-Attention을 적용합니다(Zambaldi et al., 2018). 엔티티 토큰들이 서로를 참조하여 **"슬롯 3과 슬롯 5가 같은 거점 근처에 집결"** 같은 집합 내 공간 관계를 학습합니다. 이 문맥화된 표현이 이후 Cross-Attention의 입력으로 사용됩니다.

* * *

#### Cross-Attention의 역할

Self Token(자신 관측 7-dim의 임베딩)이 Query가 되고, Self-Attention을 거친 아군·적·거점 토큰이 Key/Value가 됩니다. Cross-Attention은 **"현재 나의 상태에서 각 엔티티가 얼마나 중요한가"** 를 가중합으로 집약하여 행동(EQS 가중치 7-dim)을 결정합니다.

**train.py**

```python
# 역할별 독립 정책 라우팅
STRATEGY_POLICY_NAMES = {0: "strike_policy", 1: "vanguard_policy", 2: "support_policy"}

config = config.multi_agent(
    policies={
        name: PolicySpec(config={"model": model_cfg})
        for name in STRATEGY_POLICY_NAMES.values()
    },
    policy_mapping_fn=_policy_mapping_fn,  # agent_id → class → policy
    count_steps_by="agent_steps",
)
```

자세한 내용은 **"Problem 2: 엔티티 간 관계 정보 소실"** 섹션에서 다룹니다.

* * *

#### 3\. AWS 병렬 학습 환경 (AWS Parallel Training Environment)

로컬 단일 UE5 인스턴스의 한계를 넘어 클라우드에서 병렬로 학습하기 위해 AWS 기반 파이프라인을 구축했습니다. UE5를 Linux 바이너리로 패키징하고 S3에 적재, 학습 스크립트를 Docker 이미지로 EC2 인스턴스에서 실행합니다.

**실제 실행 규모:** EC2 인스턴스 한 대에서 UE5 프로세스 4개를 병렬로 실행했습니다(Fig 12). 아래 구성도와 클러스터 설계는 Terraform과 Ray로 구축한 **다중 노드 확장 설계**이며, 다중 노드 학습의 성능이나 비용은 측정하지 않았습니다.

* * *

#### 전체 인프라 구성

<figure class="project-media"><img src="/images/project1/aws_archi.png" alt="Fig 10. AWS 병렬 학습 인프라 구성도(다중 노드 확장 설계)" loading="lazy"><figcaption>Fig 10. AWS 병렬 학습 인프라 구성도(다중 노드 확장 설계)</figcaption></figure>

* * *

#### 인프라 구성

| 컴포넌트 | 역할 |
| --- | --- |
| **Amazon ECR** | 훈련 스크립트 Docker 이미지 레지스트리, S3로부터 UE5 바이너리 다운로드 |
| **EC2 Ray 클러스터** | Ray head + env\_runners 4개 동시 실행, GPU로 PPO 학습 |
| **Amazon S3** | UE5 바이너리 저장, 체크포인트, 훈련 데이터 영구 저장 및 W&B 연동 |
| **W&B** | 이터레이션별 보상·승률·손실 지표 실시간 모니터링 |
| **Terraform** | VPC·IAM·보안 그룹 프로비저닝 |

* * *

#### 클러스터 확장 설계

다중 노드로 확장하면 Head 노드(GPU)는 정책 gradient 업데이트를, Worker 노드(CPU Spot)는 UE5 헤드리스 인스턴스 구동 및 롤아웃 수집을 전담하도록 설계했습니다. 롤아웃 수집은 중단·재시작이 가능한 stateless 작업이기 때문에 Worker에는 비용이 낮은 Spot 인스턴스를 쓰도록 구성했습니다.

* * *

#### 학습 사이클 요약

1.  Docker 이미지 빌드 → ECR Push
2.  Ray 클러스터 기동 (`ray up`) → 학습 스크립트 업로드
3.  한 인스턴스의 env\_runner 4개가 병렬로 UE5 롤아웃 수집 → `train_batch_size=4096` 배치 구성
4.  GPU에서 PPO gradient 업데이트 → 10 이터레이션마다 S3 체크포인트 동기화
5.  신규 최고 승률 달성 시 `best/` 경로에 즉시 추가 동기화

`ray down` 시 인스턴스가 즉시 종료되며, S3 체크포인트는 유지되어 재기동 시 이어서 학습할 수 있습니다.

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/aws_ec2.png" alt="Fig 11. AWS EC2 인스턴스" loading="lazy"><figcaption>Fig 11. AWS EC2 인스턴스</figcaption></figure><figure class="project-media"><img src="/images/project1/aws_ps.png" alt="Fig 12. ps aux 커맨드로 확인한 4개의 PID(UE5 프로세스)" loading="lazy"><figcaption>Fig 12. ps aux 커맨드로 확인한 4개의 PID(UE5 프로세스)</figcaption></figure></div>

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/aws_s3.png" alt="Fig 13. AWS S3" loading="lazy"><figcaption>Fig 13. AWS S3</figcaption></figure><figure class="project-media"><img src="/images/project1/aws_log.png" alt="Fig 14. CloudWatch Log" loading="lazy"><figcaption>Fig 14. CloudWatch Log</figcaption></figure></div>

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/wan_spec.png" alt="Fig 15. WAN DB Spec" loading="lazy"><figcaption>Fig 15. WAN DB Spec</figcaption></figure><figure class="project-media"><img src="/images/project1/wan_log.png" alt="Fig 16. WAN DB Log" loading="lazy"><figcaption>Fig 16. WAN DB Log</figcaption></figure></div>

* * *

### 기술적 난제 및 해결 전략 (Problem Solving)

#### Problem 1: 멀티 에이전트 강화학습 환경(Schola + RLlib)에서의 에이전트 개별 사망 처리 결함

<figure class="project-media"><img src="/images/project1/Schola-ScholaArchitecture.png" alt="Fig 17a. Schola 플러그인 통신 구조" loading="lazy"><figcaption>Fig 17a. Schola 플러그인 통신 구조</figcaption></figure>

Schola는 gRPC를 통해 Unreal Engine 에이전트와 Python RLlib 환경을 연결하고, 매 스텝마다 액션, 관측값, 보상, 종료 신호를 동기화합니다.

**에피소드 멈춤(Episode Freeze)**: 특정 에이전트가 먼저 사망할 경우, RLlib은 해당 에이전트의 액션을 전송하지 않지만 Unreal Engine Schola는 모든 에이전트의 액션을 기다리며 대기 상태에 빠지는 통신 불일치가 발생했습니다.

**Stale dead-agent 데이터**: `NEXT_STEP` 멀티 에이전트 환경에서 이미 종료된 에이전트의 terminal state가 명시적으로 보존되지 않으면, 오래된 관측값/보상/상태 전이가 RLlib으로 다시 전달될 수 있었습니다.

<figure class="project-media"><img src="/images/project1/Schola-DeadAgent(Before).png" alt="Fig 17b. 수정 전 시차 사망 처리 문제" loading="lazy"><figcaption>Fig 17b. 수정 전 시차 사망 처리 문제</figcaption></figure>

* * *

#### Cause

**시차 종료와 스텝 동기화 방식의 불일치**

이 결함은 에이전트들이 서로 다른 timestep에 종료되는 RLlib `NEXT_STEP` 멀티 에이전트 환경에서 발생했습니다.

-   **RLlib 측**: 한 번 done 처리된 에이전트에 대해서는 더 이상 action을 보내지 않았습니다.
-   **Schola / Unreal 측**: 이미 사망한 에이전트의 terminal/truncated 상태를 유지하면서, 살아 있는 에이전트들의 step 동기화는 계속 처리해야 했습니다.

dead-agent 처리가 명시적으로 분리되지 않으면, 이미 사망한 에이전트의 stale 데이터가 RLlib으로 반환되거나 Unreal의 이후 step 로직이 terminal state를 덮어쓸 수 있었습니다. 이로 인해 RLlib과 Schola 사이의 step contract가 깨지고, 에이전트별 종료 시점이 다른 상황에서 freeze가 발생했습니다.

* * *

#### Goal

시차를 두고 발생하는 에이전트 사망(Staggered Death) 상황에서도 중단 없이 동작하는 안정적인 `NEXT_STEP` 학습 환경 구축

-   현재 step 이전에 이미 종료된 에이전트의 terminal/truncated state를 보존.
-   RLlib으로 데이터를 반환하기 전에 stale dead-agent의 observation, reward, terminated, truncated, info를 필터링.

* * *

#### Solution

**Unreal과 RLlib 양쪽에서 terminal state 보존 및 stale-agent 데이터 필터링**

Unreal 측:

-   **Terminal State Preservation**: `Step()` 이전에 이미 사망한 에이전트의 terminal/truncated 상태를 보존하여, 환경 스텝 로직이 최종 상태를 덮어쓰지 않도록 했습니다.
-   **Dead-Agent Action Filtering**: 환경 스텝 실행 전에 이미 사망한 에이전트를 action map에서 제거해 stale action이 물리나 게임 로직에 영향을 주지 않도록 했습니다.
-   **Revival Prevention**: 이후 스텝/업데이트 로직이 이미 사망한 에이전트를 실수로 부활시키지 않도록 방지했습니다.

Python / RLlib 측:

-   **Shared Dead-Agent Filter**: `BaseRayEnv._filter_dead_agents()`를 추가해, 현재 스텝 이전에 이미 done 상태였던 에이전트의 observation, reward, terminated, truncated, info를 제거했습니다.
-   **RayEnv / RayVecEnv Consistency**: 동일한 필터링을 `RayEnv.step()`와 `RayVecEnv.step()` 양쪽에 적용했습니다.
-   **Reset Safety**: `_reset_on_next_step` 중에는 필터링을 건너뛰어, 다음 에피소드의 fresh initial observation이 보존되도록 했습니다.

<figure class="project-media"><img src="/images/project1/Schola-DeadAgent(After).png" alt="Fig 17c. dead agent 필터링 후 안정화된 스텝 동기화" loading="lazy"><figcaption>Fig 17c. dead agent 필터링 후 안정화된 스텝 동기화</figcaption></figure>

* * *

#### Result

-   **Upstream PR 머지 완료**: 시차 사망(staggered death) 처리 수정이 [GPUOpen-LibrariesAndSDKs/Schola#2](https://github.com/GPUOpen-LibrariesAndSDKs/Schola/pull/2)를 통해 Schola에 반영되었고, 2026-06-01에 머지되었습니다. PR은 당시 main / Schola v2.1.1 기준으로 rebase했으며, 이 프로젝트가 사용한 버전은 Schola 2.0.1입니다.
-   **학습 안정성 확보**: 에이전트별 종료 시점이 달라 RLlib이 이미 사망한 에이전트의 액션을 더 이상 보내지 않는 `NEXT_STEP` 멀티 에이전트 환경에서 프리징을 해결했습니다.
-   **데이터 무결성**: RLlib으로 observation과 reward를 반환하기 전에 stale dead-agent 데이터를 제거하여, mixed/invalid agent 데이터가 학습 배치에 섞이지 않도록 했습니다.
-   **검증**: `RayEnv`와 `RayVecEnv`의 시차 사망 처리 동작에 대한 집중 테스트(PR 기록 기준 10건 통과)와 실제 Unreal/RLlib 연동 검증 스크립트를 추가했습니다.

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/pr1.png" alt="Fig 18. 머지된 Schola Pull Request" loading="lazy"><figcaption>Fig 18. 머지된 Schola Pull Request</figcaption></figure><figure class="project-media"><img src="/images/project1/pr2.png" alt="Fig 19. Schola PR 변경 사항 및 테스트" loading="lazy"><figcaption>Fig 19. Schola PR 변경 사항 및 테스트</figcaption></figure></div>

* * *

#### Problem 2: 엔티티 간 관계 정보 손실

<figure class="project-media"><img src="/images/project1/problem2.png" alt="Fig 20. 엔티티 관계 정보 손실과 어텐션 도입을 통한 해결" loading="lazy"><figcaption>Fig 20. 엔티티 관계 정보 손실과 어텐션 도입을 통한 해결</figcaption></figure>

초기에는 MAPPO 기반의 팀 협동 플레이 보상을 설계하여 협동성을 유도하려 했습니다. 그러나 Strike / Support / Vanguard 3가지 역할 간의 협동을 하나의 스칼라 보상으로 정의하는 것이 모호했고, 보상 해킹(Reward Hacking)이 빈번히 발생했습니다.

따라서 협동성을 직접 보상 항으로 강제하기보다, 정책이 관측 정보를 읽는 구조를 개선하는 방향으로 전환했습니다. 먼저 Cross-Attention을 사용해 Self Token(현재 에이전트 상태)이 아군·적·거점 토큰 중 행동 결정에 필요한 정보를 가중합하도록 했습니다. 이 가중치는 보상 그 자체가 아니라, 7차원 EQS 가중치 액션을 산출하기 직전의 정보 선택 결과입니다. 즉 "현재 나에게 어떤 엔티티가 중요한가"는 반영할 수 있었지만, "아군 2명이 이미 같은 거점 주변에 있다" 또는 "적 2명이 같은 거점에 집결 중이다"처럼 엔티티끼리 이루는 공간 패턴은 충분히 표현하지 못했습니다.

이 한계 때문에 이미 점령된 friendly zone에 머무르는 패널티나 non-friendly objective 접근 보상이 있어도, 정책은 여러 아군이 같은 거점에 몰려 있다는 맥락을 안정적으로 구분하지 못했습니다. 결과적으로 각 에이전트가 같은 거점을 개별적으로 중요하다고 판단해 중복 배치되는 현상이 발생했습니다.

* * *

#### Cause

226-dim 관측 벡터에서 각 엔티티 슬롯은 선형 인코더(`nn.Linear`)를 통해 먼저 독립적으로 임베딩됩니다. 이 상태에서 Self Token 하나가 Cross-Attention의 Query로 엔티티 집합을 조회하면, Attention weight는 "Self 관점에서 각 엔티티가 얼마나 참고할 만한가"를 나타냅니다.

하지만 Key/Value로 들어가는 엔티티 토큰 자체가 서로를 참조한 적이 없기 때문에, **엔티티 간 상대적 관계**(밀집도, 협공 패턴, 동일 거점 중복)는 Cross-Attention weight에 직접 반영되기 어렵습니다. Cross-Attention은 이미 주어진 엔티티 표현을 선택적으로 집약할 수는 있지만, 엔티티들 사이의 관계 표현을 새로 만들어 주지는 못했습니다.

* * *

#### Goal

보상 함수를 더 복잡하게 늘리지 않고도, 정책 입력 단계에서 중복 배치·밀집·협공 같은 공간 맥락을 행동 결정에 사용할 수 있게 하는 것.

* * *

#### Solution

**Intra-Set Self-Attention (Zambaldi et al., 2018)**

각 엔티티 그룹(아군 / 적 / 거점)에 대해, Cross-Attention 이전에 **Self-Attention 레이어**를 삽입하여 엔티티들이 서로를 참조하도록 했습니다. Self-Attention을 거친 엔티티 토큰은 "이 아군은 이미 다른 아군과 같은 거점 근처에 있다", "이 적들은 같은 거점 방향으로 모여 있다"와 같은 문맥 정보를 포함하게 됩니다.

이후 Cross-Attention에서 Self Token은 단순한 개별 엔티티가 아니라 이 **문맥화된** 엔티티 정보를 집약하므로, 최종 EQS 가중치가 개별 중요도뿐 아니라 팀 배치와 공간 패턴까지 반영할 수 있습니다.

**policy.py — Relational Self-Attention pipeline**

```python
# 1. 선형 인코딩: 원본 특성 → hidden 차원
a_enc = self.ally_enc(allies)                  # (B, 8, 64)

# 2. Self-Attention: 아군 토큰끼리 상호 참조
#    → "슬롯 3과 슬롯 5가 같은 거점 근처에 있다" 등의 관계를 학습
a_rel, _ = self.ally_self_attn(a_enc, a_enc, a_enc,
                               key_padding_mask=ally_mask)

# 3. Residual + LayerNorm: 원본 정보 보존 + 학습 안정화
a_enc = self.ally_ln(a_enc + a_rel)            # (B, 8, 64)

# 4. Cross-Attention: Self Token이 문맥화된 아군 정보를 집약
a_ctx, _ = self.ally_attn(q, a_enc, a_enc,
                          key_padding_mask=ally_mask)  # (B, 1, 64)
```

**패딩 마스크 처리**: C++ 관측 레이아웃의 `0=유효, 1=패딩` 마스크를 Self-Attention과 Cross-Attention 양쪽에 동일하게 적용합니다. `_safe_mask()`가 모든 슬롯이 패딩인 경우 슬롯 0을 강제 언마스크하여 NaN을 방지합니다. C++ 측 수정 없이 Python 정책만으로 완결됩니다.

**policy.py — safe mask**

```python
def _safe_mask(m: torch.Tensor) -> torch.Tensor:
    all_masked = m.all(dim=1, keepdim=True)   # (B, 1)
    return m & ~all_masked                     # 모든 슬롯 패딩 시 슬롯 0 언마스크
```

* * *

#### Result

**설계 제약과 Trade-off**

| 항목 | 값 |
| --- | --- |
| 파라미터 증가 | 168K → 268K (+60%) |
| 추론 레이턴시 | < 2ms (0.3초 스텝 예산 대비 0.7%) |
| ONNX 호환성 | opset 14 — UE5 NNE 변경 없음 |
| C++ 수정 | 없음 (패딩 마스크 레이아웃 재사용) |

이 문제는 단순한 설계 가설이 아니라 실제 Unreal 평가 로그에서 확인되었습니다. 최종 Self+Cross Attention 체크포인트를 24 episode, 15,715 team-step 동안 평가한 결과, 최근접 거점 분산도는 **0.454**, 5명의 최근접 거점 고유 수는 평균 **2.27 / 5**, 같은 거점이 최근접인 최대 인원은 평균 **3.36명**이었습니다. 두 명 이상의 최근접 거점이 같은지를 나타내는 이진 duplicate rate는 거의 항상 1.0으로 포화되어, 분산도와 max-cluster size를 핵심 지표로 사용했습니다.

측정 방법과 전체 결과는 아래 **"Attention 패턴 실증 분석"** 섹션에 있습니다. Self-Attention을 끈 모델을 같은 66 iteration으로 학습해 비교했을 때, 최근접 거점 분산도는 **0.318 → 0.454**, 5명 모두 같은 거점이 최근접인 스텝은 **46.5% → 16.0%** 였습니다. 승리는 3/24 대 7/24로 보조 지표이며, 모델마다 학습과 평가를 한 번씩만 한 결과입니다.

* * *

#### Problem 3: 스텝 속도와 에이전트 이동 간의 타이밍 불일치

에이전트가 이전 스텝에서 결정된 목적지에 도달하기 전에 새로운 스텝이 실행되어 이동이 취소되는 문제가 발생하여 학습의 품질이 크게 훼손되었습니다.

* * *

#### Cause

학습 환경에서 `AGymConnectorManager`의 `Tick()`이 매 프레임(60Hz+) `Connector->Step()`을 호출하였습니다.

* * *

#### Goal

스텝 주기를 에이전트의 EQS 기반 이동 완료 시간에 맞게 조율하여, 에이전트가 목적지까지 실제로 이동한 후 관측이 수집되도록 보장합니다.

* * *

#### Solution

**`AGymConnectorManager` 오버라이딩**

Schola의 학습 루프 진입점 구조는 다음과 같습니다.

```
AGymConnectorManager::Tick()
    └─ UAbstractGymConnector::Step()          ← 1회 학습 스텝
           ├─ ResolveEnvironmentStateUpdate()  ← Python에서 액션 수신 (gRPC, ~10ms 블로킹)
           ├─ HandleStep() / HandleReset()     ← 환경에 액션 적용
           └─ SubmitState()                    ← 관측·보상 Python으로 전송
```

`UAbstractGymConnector::Step()`은 Python과의 전체 한 사이클을 원자적으로 처리하며, 내부에서 `ResolveEnvironmentStateUpdate()`가 gRPC 응답을 블로킹 대기합니다. 따라서 **스텝 호출 빈도를 제어하는 유일한 지점**은 `Step()`을 직접 호출하는 `AGymConnectorManager::Tick()`입니다. 커넥터 내부 구현을 수정하지 않고 오직 `Tick()` 오버라이드만으로 스텝 속도를 외부에서 제어할 수 있다고 판단했습니다.

* * *

**`ADEGymConnectorManager` 구현**

`AGymConnectorManager`를 상속하는 커스텀 클래스 `ADEGymConnectorManager`를 구현하고, `AGymConnectorManager::Tick()` 대신 `AActor::Tick()`를 직접 호출하여 `Connector->Step()` 호출 빈도를 `StepInterval` 변수로 제어합니다.

**ADEGymConnectorManager.h**

```cpp
// 에디터에서 스텝 간격 조정 가능
UPROPERTY(EditAnywhere, Category = "Schola|Throttling",
    meta = (ClampMin = "0.01", ClampMax = "10.0"))
float StepInterval = 0.3f;  // 초 단위, 기본 2Hz
```

`StepInterval = 0.3s`는 EQS 48샘플 쿼리 소요 시간(~5ms) + NavMesh 경로 계산(~2ms) + 에이전트 이동 거리(최대 탐색 반경 600cm, 이동 속도 600cm/s 기준 ~1초)를 고려한 값입니다. 에이전트가 목적지까지 충분히 이동한 후 관측이 수집되는 최소 주기를 프로파일링하여 결정했습니다.

**ADEGymConnectorManager.cpp — Implementation of Tick throttling**

```cpp
void ADEGymConnectorManager::Tick(float DeltaTime)
{
    // AGymConnectorManager::Tick 우회 — 직접 매 프레임 Step 호출 방지
    AActor::Tick(DeltaTime);

    if (!Connector) return;

    // 연결 대기 단계: Step은 내부적으로 CheckForStart()만 실행, 블로킹 없음
    if (Connector->IsNotStarted())
    {
        Connector->Step();
        return;
    }

    // 실행 단계: StepInterval마다 1회 Step 호출
    if (Connector->IsRunning())
    {
        // 에디터 백그라운드 전환 후 DeltaTime 급등으로 인한 버스트 스텝 방지
        const float ClampedDelta = FMath::Min(DeltaTime, StepInterval);
        StepAccumulator += ClampedDelta;
        if (StepAccumulator >= StepInterval)
        {
            StepAccumulator = 0.0f;
            Connector->Step();
        }
    }
}
```

에디터 내 `BP_GymConnectorManager`의 부모 클래스를 `ADEGymConnectorManager`로 변경하는 것만으로 적용이 완료됩니다. `StepInterval`을 에디터 디테일 패널에서 값을 직접 조정할 수 있어 재빌드 없이 타이밍을 튜닝할 수 있습니다.

* * *

#### Result

`StepInterval = 0.3s` 기준으로 에이전트가 EQS 목적지에 완전히 도달한 뒤 다음 관측이 수집되어 학습 데이터 품질이 개선되었습니다. 에디터 백그라운드 전환 시 발생하던 `DeltaTime` 급등에 의한 버스트 스텝 역시 `FMath::Min(DeltaTime, StepInterval)` 클램핑으로 차단되었습니다. `StepInterval` 단일 변수로 학습 속도와 이동 완료율 사이의 트레이드오프를 재빌드 없이 조절할 수 있는 구조가 완성되었습니다.

* * *

### Attention 패턴 실증 분석

#### 핵심 결론

이 절은 가중치를 매 스텝 바꾸는 두 **동적** 모델의 구조를 비교합니다(Cross-only 대 Self+Cross, 각 24경기, 단일 학습·평가 세션). 고정 가중치 대비 동적 가중치의 효과를 보여 주는 근거가 아니며, 그 비교는 아래 **"고정 가중치와 동적 가중치 비교"** 절에서 다룹니다.

Self-Attention을 추가한 모델은 최근접 거점 분산도가 **0.318 → 0.454** 로 높았고, 5명 모두 같은 거점이 최근접인 스텝은 **46.5% → 16.0%** 로 적었습니다. 평균 에피소드 보상은 거의 같았으므로, 두 모델의 차이는 보상 총량보다 **팀이 거점 주변에 퍼지는 방식** 에서 나타났습니다.

> **최근접 거점 분산도의 정의:** 팀 스텝마다 5명이 각자 가장 가까운 거점을 구하고, 그 고유 개수를 5로 나눈 값입니다. 점령률, 점령 구역 진입률, 거점 소유 시간과는 다른 지표입니다. 아래 그림에는 objective coverage로 표기되어 있습니다.

#### 검증 설계

분석은 세 축으로 구성했습니다. 먼저 Python synthetic probe로 Self-Attention과 Cross-Attention이 대형 변화에 반응하는지 확인했습니다. 다음으로 Unreal short evaluation에서 실제 팀 배치가 거점에 어떻게 분포되는지 측정했습니다. 마지막으로 Self-Attention을 제거한 Cross-only 모델을 동일 조건으로 학습하고 같은 평가 프로토콜로 비교하여, Self-Attention 블록의 기여를 분리했습니다.

| 검증 항목 | 측정 결과 | 해석 |
| --- | --- | --- |
| 패딩 마스크 | 패딩 슬롯 attention 최대값 **0.000** | 유효하지 않은 엔티티 슬롯이 attention 계산에 누수되지 않았습니다. |
| 대형 변화 민감도 | 아군 Self-Attention DeltaMax: Vanguard 0.1086, Strike 0.0945, Support 0.0582. 적군 DeltaMax: Strike 0.1165 | Vanguard는 아군 대형 변화에, Strike는 적군 집결 변화에 더 민감하게 반응했습니다. |
| Self → Cross 전달 | 전체 Self-Cross consistency 0.639, Vanguard 0.917, Strike ally Cross TV shift 0.1347 | Self-Attention에서 형성된 문맥 변화가 행동 직전 Cross-Attention 분포까지 전달되었습니다. |
| 중복 회피 proxy | Strike의 crowded-objective avoidance proxy에서 Self-Attention gain **+0.0178** | 중복 회피 신호는 Strike에서 가장 뚜렷했으며, 모든 역할에 동일하게 나타나는 보편 효과는 아니었습니다. |
| Unreal 행동 평가 | 최근접 거점 분산도 0.454, 최근접 거점 고유 수 평균 2.27/5, 평균 max-cluster size 3.36명 | 실제 플레이에는 군집이 일부 남았고, A/B 비교에서는 Self-Attention을 추가한 모델의 군집이 더 작았습니다. |

<figure class="project-media"><img src="/images/project1/attn_probe_metric_summary.png" alt="Attention probe metric summary" loading="lazy"><figcaption>Fig 25. Attention probe metric summary</figcaption></figure>

<figure class="project-media"><img src="/images/project1/unreal_eval_behavior_metrics.png" alt="Unreal evaluation behaviour metrics" loading="lazy"><figcaption>Fig 26. Unreal 행동 평가 지표</figcaption></figure>

<figure class="project-media"><img src="/images/project1/unreal_eval_clustering_profile.png" alt="Unreal objective clustering profile" loading="lazy"><figcaption>Fig 27. 최근접 거점 분산도 및 clustering profile</figcaption></figure>

#### A/B Ablation: Self-Attention 유무 비교

Self-Attention을 끈 모델(`USE_SELF_ATTN=0`, Cross-Attention 전용 변형)을 최종 Self+Cross 모델과 같은 맵, 같은 스크립트 AI 난이도, 같은 MAPPO 설정, 같은 **66 iteration / 약 136만 agent-step** 조건으로 학습했습니다. 이후 두 체크포인트를 동일한 24-episode·8-environment 프로토콜로 평가했습니다. 두 모델의 유일한 구조적 차이는 Self-Attention 블록이므로, 아래 차이는 관측 인코더의 영향으로 해석할 수 있습니다. 다만 모델마다 학습과 평가를 한 번씩만 했으므로 시드에 따른 변동은 분리하지 못했습니다.

| 지표 (최근접 거점 기준) | Cross-only | Self + Cross | 변화 |
| --- | --- | --- | --- |
| 최근접 거점 분산도 (고유 수 ÷ 5) | 0.318 | **0.454** | **+0.136** |
| 최근접 거점 고유 수 평균 (5개 중) | 1.59 | **2.27** | **+0.68** |
| 최대 군집 크기 (낮을수록 좋음) | 4.10 | **3.36** | **−0.74명** |
| 5명 모두 같은 거점이 최근접인 스텝 비율 | 46.5% | **16.0%** | **−30.5%p** |
| 분산도 추이 (초반 → 후반) | 0.28 → 0.32 (정체) | 0.36 → 0.52 (상승) | 에피소드 진행 중 분산 개선 |
| 스크립트 AI 상대 승리 (보조 지표) | 3/24 | 7/24 | +4경기 |
| 평균 에피소드 보상 | 152.7 | 148.9 | −3.8 (거의 동일) |

승리 수의 차이는 4경기이며, 양측 Fisher 정확검정의 p값은 약 0.286입니다. 이 표본으로는 승률에 대한 효과를 확정할 수 없습니다.

<figure class="project-media"><img src="/images/project1/attn_ab_self_attn_effect.png" alt="학습된 A/B ablation: Cross-only vs Self+Cross — Self-Attention 효과" loading="lazy"><figcaption>Fig 28. 두 동적 모델의 A/B 비교: 최근접 거점 분산도, 군집 크기, 승률(3/24 대 7/24, 보조 지표).</figcaption></figure>

<figure class="project-media"><img src="/images/project1/attn_ab_clustering_comparison.png" alt="A/B 군집 비교: unique-objective 분포 및 에피소드 진행에 따른 coverage" loading="lazy"><figcaption>Fig 29. Self-Attention 유무에 따른 최근접 거점 고유 수 분포와 에피소드 진행에 따른 분산도 변화.</figcaption></figure>

#### Attention Weight 시각 분석

학습된 체크포인트에서 attention weight를 직접 추출하여 Self-Attention → Cross-Attention 파이프라인이 설계 의도대로 연결되는지 확인했습니다. 동일한 정책에 두 시나리오를 입력했습니다. **Clustered**는 아군 4명이 동일 거점 반경 내에 밀집한 경우이고, **Spread**는 아군 4명이 맵의 서로 다른 코너에 분산된 경우입니다. 모든 역할과 시나리오에서 패딩 슬롯 4–7의 attention weight는 0.00으로 억제되었습니다.

Vanguard에서 연결이 가장 뚜렷했습니다. 아군이 밀집하면 두 단계 모두 슬롯 3을, 분산되면 모두 슬롯 1을 강하게 참조했습니다.

<details class="project-fold">
<summary>역할별 Self-Attention·Cross-Attention 상세 (표 1개, 그림 9개)</summary>

##### Self-Attention: 엔티티 간 공간 관계 포착

Self-Attention은 Cross-Attention 이전에 엔티티 토큰들이 서로를 참조하도록 만드는 단계입니다. 이 단계의 핵심은 개별 아군·적·거점 슬롯을 독립적으로 읽는 것이 아니라, 밀집도와 대형 변화 같은 **엔티티 간 관계**를 토큰 표현에 반영하는 것입니다.

| 역할 | 대형 민감도 | 주요 관찰 |
| --- | --- | --- |
| **Strike** | 중간 (Δmax ≈ 0.19) | Clustered에서는 4개 슬롯을 비교적 균등하게 참조하고, Spread에서는 Assault 슬롯 1에 집중했습니다. |
| **Support** | 낮음 (Δmax ≈ 0.06) | 대형과 무관하게 전 슬롯을 균등하게 유지했습니다. 팀 전체를 안정적으로 모니터링해야 하는 회복 역할과 일치합니다. |
| **Vanguard** | 높음 (Δmax ≈ 0.29) | Clustered에서는 슬롯 3, Spread에서는 슬롯 1로 초점이 이동했습니다. 전선 앵커 역할이 팀 배치 변화에 가장 민감하게 반응했습니다. |

<figure class="project-media"><img src="/images/project1/attn_comparison_strike.png" alt="Fig 30. STRIKE Self-Attention, Clustered vs Spread vs Difference" loading="lazy"><figcaption>Fig 30. STRIKE Self-Attention, Clustered vs Spread vs Difference</figcaption></figure>

<figure class="project-media"><img src="/images/project1/attn_comparison_support.png" alt="Fig 31. SUPPORT Self-Attention, Clustered vs Spread vs Difference" loading="lazy"><figcaption>Fig 31. SUPPORT Self-Attention, Clustered vs Spread vs Difference</figcaption></figure>

<figure class="project-media"><img src="/images/project1/attn_comparison_vanguard.png" alt="Fig 32. VANGUARD Self-Attention, Clustered vs Spread vs Difference" loading="lazy"><figcaption>Fig 32. VANGUARD Self-Attention, Clustered vs Spread vs Difference</figcaption></figure>

##### Cross-Attention: 행동 직전 정보 집약

Cross-Attention은 Self Token이 Query가 되어 아군·적·거점 토큰을 조회하는 단계입니다. 이 결과는 EQS 가중치, 즉 실제 행동 결정으로 이어지므로 에이전트가 행동 직전에 어떤 정보를 참고했는지 보여줍니다. 적 슬롯은 전 역할에서 거의 균등한 위협으로 처리되었고, 거점 슬롯은 역할별로 다른 우선순위를 보였습니다. 아군 슬롯에서는 Self-Attention에서 형성된 초점이 Cross-Attention에서도 유지되는지 확인했습니다.

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/attn_cross_strike_clustered.png" alt="Fig 33. STRIKE Cross-Attention, Clustered" loading="lazy"><figcaption>Fig 33. STRIKE Cross-Attention, Clustered</figcaption></figure><figure class="project-media"><img src="/images/project1/attn_cross_strike_spread.png" alt="Fig 34. STRIKE Cross-Attention, Spread" loading="lazy"><figcaption>Fig 34. STRIKE Cross-Attention, Spread</figcaption></figure></div>

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/attn_cross_vanguard_clustered.png" alt="Fig 35. VANGUARD Cross-Attention, Clustered" loading="lazy"><figcaption>Fig 35. VANGUARD Cross-Attention, Clustered</figcaption></figure><figure class="project-media"><img src="/images/project1/attn_cross_vanguard_spread.png" alt="Fig 36. VANGUARD Cross-Attention, Spread" loading="lazy"><figcaption>Fig 36. VANGUARD Cross-Attention, Spread</figcaption></figure></div>

<div class="project-media-grid"><figure class="project-media"><img src="/images/project1/attn_cross_support_clustered.png" alt="Fig 37. SUPPORT Cross-Attention, Clustered" loading="lazy"><figcaption>Fig 37. SUPPORT Cross-Attention, Clustered</figcaption></figure><figure class="project-media"><img src="/images/project1/attn_cross_support_spread.png" alt="Fig 38. SUPPORT Cross-Attention, Spread" loading="lazy"><figcaption>Fig 38. SUPPORT Cross-Attention, Spread</figcaption></figure></div>

가장 명확한 사례는 Vanguard입니다. Clustered에서는 Self-Attention과 Cross-Attention이 모두 슬롯 3을 강하게 참조했고, Spread에서는 두 단계 모두 슬롯 1로 초점이 이동했습니다. 이는 Self-Attention이 만든 문맥화된 표현을 Cross-Attention이 행동 직전 정보 집약 단계에서 일관되게 활용했음을 보여줍니다.

</details>

#### 해석 범위

이 결과는 Self-Attention이 관측 인코더에 공간 관계를 읽는 능력을 제공한다는 encoder-level evidence입니다. 역할 자체는 역할별 정책과 보상 함수의 영향을 함께 받았으며, attention만으로 완전한 협동이나 자발적 역할 분화가 발생했다고 해석해서는 안 됩니다. 또한 현재 결과는 모델당 단일 평가 세션의 점 추정치이므로, 다중 시드 검증은 후속 과제로 남습니다.

* * *

### 고정 가중치와 동적 가중치 비교

두 가지를 시험했습니다. 두 실험의 분석 기준은 각 평가 경기를 치르기 전에 고정했습니다.

-   **학습한 가중치가 수작업 고정값보다 나은가?** 그렇습니다. 첫 실험에서 438.9점 앞섰습니다.
-   **상황에 따라 바꾸면 같은 정책의 평균 고정값보다도 나은가?** 확정하지 못했습니다. 첫 실험에서는 앞섰고, 재실험에서는 구분되지 않았습니다.

#### 첫 실험 (r1)

같은 144개 시작 조건에서 세 방식을 각각 치렀습니다(총 432경기, 모두 유효). 맵은 Crosscourt\_5v5, 상대는 스크립트 AI(Tier 3), 경기는 600점 선취 또는 300초입니다.

| 방식 | 매 스텝 보내는 값 | Blue 점수 차 (평균 ± 표준편차) | 승 / 패 |
| --- | --- | --- | --- |
| H · 수동 | 스크립트 AI의 역할별 상수 | −292.7 ± 182.4 | 9 / 135 |
| M · 평균 | 정책 출력의 역할별 평균 | +80.2 ± 248.2 | 96 / 48 |
| D · 동적 | 현재 상태에 대한 정책 출력 | +146.2 ± 243.6 | 101 / 43 |

| 비교 (같은 시작 조건끼리) | 추정값 | 95% 구간 |
| --- | --- | --- |
| D − M (주 비교) | +65.9 | \[+19.5, +115.0\] |
| D − H (보조 비교) | +438.9 | \[+399.2, +481.2\] |

-   동적 방식은 같은 정책의 평균 벡터보다 600점 경기에서 약 66점 앞섰습니다. 구간은 0을 포함하지 않지만 승수는 101 대 96으로 비슷하고, 18개 블록 중 5개에서는 평균 벡터가 앞섰습니다. **아래 재실험에서는 이 차이가 확인되지 않았습니다.**
-   수동 상수와의 차이는 대부분 벡터 자체에서 나옵니다. 고정한 평균 벡터 M이 이미 H보다 약 373점 높습니다.

<figure class="project-media"><img src="/images/project1/fixed_dynamic_r1_blocks.svg" alt="r1의 블록별 D − M, D − H 점수 차" loading="lazy"><figcaption>Fig 39. r1의 블록별 점수 차(D − M, D − H). 양수는 동적 방식이 앞선 블록입니다.</figcaption></figure>

#### 재실험 (r2)

H와 M 사이의 고정 후보 5개를 개발용 240경기로 비교해 가장 좋은 하나를 고른 뒤, 새 시드의 시작 조건 144개에서 동적 방식과 겨뤘습니다(평가 288경기, 총 528경기 모두 유효).

| 고정 후보 (H에서 M으로 섞은 비율) | 0 (= H) | 0.25 | 0.5 | 0.75 | 1 (= M) |
| --- | --- | --- | --- | --- | --- |
| Blue 점수 차 평균 (각 48경기) | −303.6 | −278.0 | −170.1 | −53.5 | **+136.8** |

| 방식 (각 144경기) | Blue 점수 차 (평균 ± 표준편차) | 승 / 패 |
| --- | --- | --- |
| 고른 고정값 (= M) | +86.9 ± 244.9 | 90 / 54 |
| D · 동적 | +110.1 ± 230.2 | 98 / 46 |

| 비교 | 추정값 | 95% 구간 |
| --- | --- | --- |
| D − 고른 고정값 (주 비교) | +23.3 | \[−11.3, +55.7\] |

-   고른 고정값이 M 그대로였으므로 이 비교는 첫 실험의 D − M을 새 시드로 다시 한 것입니다. 방향은 같지만 구간이 0을 포함합니다. 두 실험을 함께 보면 동적 방식이 평균 고정값보다 낫다고 단정할 수 없습니다. 두 방식이 같다는 증명도 아닙니다.
-   고정값끼리는 차이가 뚜렷합니다. 수동 상수 H에서 정책 평균 M으로 갈수록 점수가 단조롭게 올랐습니다.
-   비용도 다릅니다. 동적 방식은 에이전트마다 스텝당 추론 1회(CPU 1스레드에서 1.5~1.8 ms, 오프라인 측정)가 필요하고, 고정값은 추론이 필요 없습니다.

<figure class="project-media"><img src="/images/project1/fixed_dynamic_r2_blocks.svg" alt="r2의 블록별 D − 고정값 점수 차" loading="lazy"><figcaption>Fig 40. r2의 블록별 점수 차(D − 고른 고정값)</figcaption></figure>

#### 결론의 범위와 한계

-   체크포인트 하나, 학습하지 않은 맵, 스크립트 상대에서 얻은 결과입니다. M은 같은 정책에서 얻은 값이므로, 잘 튜닝한 고정값보다 동적 방식이 낫다는 근거는 아닙니다.
-   고정 후보는 H와 M을 잇는 직선 위 5점뿐입니다. M보다 좋은 고정값이 있는지는 시험하지 않았습니다.
-   같은 시드는 시작 조건만 고정합니다. 같은 조건에서 H를 반복했을 때 점수 차가 평균 183.6점 달라졌습니다(파일럿 24쌍). 그래서 분석 단위는 경기가 아니라 블록입니다. 블록은 실험마다 18개이고 이어서 실행했으므로 블록 간 상관이 남아 있을 수 있습니다.
-   r1의 역할 배치별 D − M 평균은 +18.0, +84.5, +95.3입니다. 사전 지정하지 않은 사후 분석입니다.
-   `EnemyVisibility` 가중치는 이 빌드에서 EQS 점수를 거의 바꾸지 않습니다. 세 방식이 같은 질의를 쓰므로 비교는 성립합니다.

원자료: [r1 결과표](https://github.com/yoosunghong/Dynamic-EQS/blob/main/experiments/project1_fixed_vs_dynamic/runs/r1/analysis.md) · [r2 결과표](https://github.com/yoosunghong/Dynamic-EQS/blob/main/experiments/project1_fixed_vs_dynamic/runs/r2/analysis.md)

* * *

### 결과 (Results)

#### 학습 결과

총 2.5M(250만) 타임스텝에 걸쳐 MAPPO 기반 ScriptedAI 대전 학습을 수행했습니다.

<figure class="project-media"><img src="/images/project1/result_reward.png" alt="Fig 21. reward" loading="lazy"><figcaption>Fig 21. reward</figcaption></figure>

<figure class="project-media"><img src="/images/project1/result_vf.png" alt="Fig 22. vf explained" loading="lazy"><figcaption>Fig 22. vf explained</figcaption></figure>

<figure class="project-media"><img src="/images/project1/result_entropy.png" alt="Fig 23. entropy" loading="lazy"><figcaption>Fig 23. entropy</figcaption></figure>

#### 핵심 수치 요약

| 지표 | 값 | 의미 |
| --- | --- | --- |
| **episode\_mean** | 0 → 40, 17, 48 수렴 |
| **vf/explained\_var** | 0.8 이상 | Critic이 미래 보상의 80% 이상을 설명 — 높은 상태 가치 예측력 |
| **entropy** | 초기 상승 후 하락 중 | 탐험→활용 전환 확인 |

**학습 종료 판단:** lr 스케줄러가 0에 도달하고 reward가 plateau에 진입한 2.5M 스텝에서 학습을 종료했습니다.

* * *

#### 승률

아래는 훈련 중 집계한 승률입니다. 스크립트 AI 상대 승률이 초기 0%에서 약 70%까지 올랐고, 중간의 하락은 상대 티어가 오른 시점에 나타났습니다. 체크포인트를 따로 평가한 결과(Self+Cross 7/24, Cross-only 3/24)와는 조건이 다르므로 직접 비교할 수 없습니다.

<figure class="project-media"><img src="/images/project1/win_rate.png" alt="Fig 24. win rate" loading="lazy"><figcaption>Fig 24. win rate</figcaption></figure>

* * *

#### 기타 시행 착오

이동·조준을 직접 제어하려던 초기 설계는 필요한 샘플이 너무 많아, EQS 가중치만 정하는 구조로 바꿨습니다. 처음부터 셀프 플레이로 학습하면 정책 붕괴가 반복되어, 스크립트 AI를 상대로 학습하는 방식으로 바꿨습니다.

<details class="project-fold">
<summary>두 가지 시행착오 자세히 보기</summary>

**1\. RL 행동 공간 정의 — 세부 제어에서 전략적 포지셔닝으로**

초기 설계에서는 이동 방향, 속도, 조준 등 저수준(Low-level) 행동을 RL로 직접 제어하려 했습니다. 그러나 로컬 환경에서의 실험 결과, 수렴에 필요한 샘플 수가 현실적인 학습 시간 내에 달성 불가능한 수준임을 확인했습니다.

이에 Unreal Engine의 기존 내비게이션·EQS 시스템을 활용해 저수준 행동을 위임하고, RL은 **전략적 포지셔닝**만 담당하는 방향으로 전환했습니다. 구체적으로는 EQS 쿼리에 사용되는 7차원 가중치 벡터를 RL 정책의 출력으로 정의하여, 정책이 "어디에 위치할 것인가"를 결정하고 실제 이동은 UE5 시스템에 위임하는 구조로 수렴했습니다.

**2\. 셀프 플레이 — 복잡한 환경에서의 정책 붕괴**

MuZero에서 영감을 받아 초기에는 셀프 플레이(Self-Play) 방식으로 처음부터 학습을 시도했습니다. 그러나 3가지 역할 타입(Strike / Support / Vanguard), 변동하는 아군·적 수, 거점 점령 상태 등 환경 복잡도가 높은 상황에서는 양측이 동시에 발전하는 과정에서 보상이 수렴하지 않고 정책 붕괴(Policy Collapse)가 반복적으로 발생했습니다.

이를 해결하기 위해 초반 게임 규칙의 학습을 담당할 고정된 스크립트 AI 대전으로 학습을 수행하고, 이후에 셀프 플레이와 스크립트 AI를 섞는 방식도 시도했습니다. 현재 코드는 스크립트 AI만 상대로 사용합니다.

</details>

* * *

#### 향후 계획

**RL 에이전트의 난이도 구현**

-   RL 에이전트의 난이도를 구현하기 위해 다양한 방법의 실험 예정(학습시간으로 조정할지, Temperature를 부여할지)
-   난이도별 모델을 별도로 학습해야하는지, 하나의 모델에 난이도별 파라미터를 부여할지 실험하여 비교할 예정입니다.

**AWS 클라우드에서의 다중 EC2 인스턴스 활용**

-   현재는 하나의 EC2 인스턴스에서 4개의 UE5를 실행하여 학습하는 상황입니다. Ray 클러스터를 활용하여 다중 EC2 인스턴스 분산 학습 환경을 구축할 예정입니다.
