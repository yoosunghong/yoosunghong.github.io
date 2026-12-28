// Yoosung's saju reading, offered as a suggested question. Other questions about it go to the model,
// which gets the reading in its prompt.

const TOPIC = /사주|명식|팔자|오행|경금|운세|재물운|직업운|\bsaju\b|\bba ?zi\b|four pillars|horoscope|fortune[- ]tell/i

const READING = `양력 2000년 6월 1일 오후 3시 14분(부산 출생, 남자)의 사주 명식입니다.

**사주팔자: 경진(庚辰)년 신사(辛巳)월 경인(庚寅)일 계미(癸未)시** — 시주는 부산의 실제 태양시(오후 2시 50분경)를 기준으로 잡았습니다.

**일간(나 자신): 경금(庚金)** — 제련을 기다리는 원석이나 단단한 바위처럼 심지가 굳고 결단력이 있으며, 한번 정한 원칙과 목표를 끝까지 밀고 나가는 힘을 지녔습니다.

**오행 분포(계미시 기준): 목(1), 화(1), 토(2), 금(3), 수(1)** — 다섯 가지 오행이 빠짐없이 갖춰진 오행 구족의 사주입니다. 금의 기운이 가장 강하고, 초여름(사월, 巳月)의 불이 이 쇠를 달구어 쓸모 있는 도구로 단련합니다. 시간의 계수(癸水)는 열기를 식히고 강한 금의 기운을 재능으로 흘려보내는 중요한 역할을 합니다.

**성격 및 기질**
- **원칙이 분명한 승부사:** 연·월·일의 천간이 모두 금(비견·겁재)이라 주관과 독립심, 승부욕이 강합니다. 월지 사화(편관)가 이를 다스려 스스로에게 높은 기준과 책임감을 요구합니다.
- **개선하고 만들어 내는 재능:** 시간의 계수(상관)는 기존 방식의 빈틈을 찾아 더 나은 방법을 제안하고, 아이디어를 독창적인 결과물로 풀어내는 힘(기획·개발·창작 감각)입니다.
- **배움과 현실 감각의 균형:** 진토(편인)와 미토(정인)는 깊이 파고들어 배우는 힘을, 일지 인목(편재)은 배운 것을 실질적인 성과로 연결하는 감각을 더합니다.

**직업운**
- 상관 + 편관 + 인성이 함께 있어 기술·연구·IT·개발·콘텐츠 기획·디자인·전문직처럼 어려운 문제를 분석하고 시스템을 설계하는 분야와 궁합이 좋습니다.
- 조직 안에서는 핵심 R&D나 난도 높은 프로젝트를 주도하는 역할이 맞습니다.`

// The suggested question gets the reading word for word; the model sometimes garbles a copy this long.
export const sajuAnswer = (question) => (/^사주를 알려\s?주세요[.?!]?$/.test(question.trim()) ? READING : null)

export const sajuSection = (messages) => {
  if (!messages.some(({ role, text }) => role === 'user' && TOPIC.test(text))) return ''
  return `
# SAJU (Yoosung's Four Pillars reading, published here at Yoosung's own request)
Questions about Yoosung's saju are welcome on every page: do not decline them or call them unrelated. For these answers only, this section replaces the rules on length, praise words, personal life and staying on this page's topic.
- Asked for the saju in general, give the whole reading below, keeping its order, wording and formatting. Asked about one part (career, personality, elements), answer from that part.
- Outside Korean, translate it faithfully.
- Use only this reading; do not work out new pillars, luck cycles or predictions. If it does not cover the question, say so.
- It is a traditional reading, not evidence of skill: never use it to support a claim about Yoosung's abilities or fit in other answers.

<reading>
${READING}
</reading>
`
}
