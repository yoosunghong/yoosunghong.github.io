// Lexical retrieval (BM25). Latin words are matched whole, Hangul as character bigrams so that
// particles and endings ("강점이", "강점은") do not break a match.

const K1 = 1.4
const B = 0.6
const HEADING_WEIGHT = 3

// Recruiter vocabulary rarely appears in technical write-ups, so map it onto the words that do.
const EXPANSIONS = [
  [/강점|장점|잘하|뛰어|인상|strength|strong|best|impress|stand ?out/i, '결과 성과 핵심 개선 results highlights improvement'],
  [/어려|난제|문제|힘들|트러블|해결|challeng|difficult|hard|problem|trouble|solv/i, '난제 해결 problem cause solution result'],
  [/성과|결과|수치|효과|result|outcome|impact|metric|achiev/i, '결과 수치 성능 results performance metrics'],
  [/역할|기여|담당|맡|role|contribut|responsib/i, '역할 구현 개요 role overview implementation'],
  [/기술|스택|언어|도구|tech|stack|tool|language/i, '기술 스택 tech stack'],
  [/구조|아키텍처|설계|architect|design|structure/i, '아키텍처 구조 설계 architecture design'],
  [/한계|아쉬|개선점|부족|limit|weak|improve|regret/i, '한계 개선점 시행 착오 향후 limitations future'],
  [/배운|배웠|학습한|느낀|learn|lesson|takeaway/i, '학습한 점 배웠습니다 lessons learned'],
  [/수상|상 받|자격|특허|award|certif|patent/i, '수상 자격증 특허 awards certifications patents'],
]

export const tokenize = (text) => {
  const tokens = []
  for (const [word] of text.toLowerCase().matchAll(/[a-z0-9][a-z0-9+#]*|[가-힣]+/g)) {
    if (/[가-힣]/.test(word) && word.length > 2) {
      for (let i = 0; i < word.length - 1; i += 1) tokens.push(word.slice(i, i + 2))
    } else {
      tokens.push(word)
    }
  }
  return tokens
}

const queryWeights = (question, previousQuestion) => {
  const weights = new Map()
  const add = (text, weight) => {
    for (const token of new Set(tokenize(text))) {
      weights.set(token, Math.max(weights.get(token) ?? 0, weight))
    }
  }
  if (previousQuestion) add(previousQuestion, 0.35)
  for (const [pattern, words] of EXPANSIONS) if (pattern.test(question)) add(words, 0.5)
  add(question, 1)
  return weights
}

export const retrieve = (chunks, { question, previousQuestion = '', budget = 16000 }) => {
  const size = ({ heading, text }) => heading.length + text.length
  if (chunks.reduce((sum, chunk) => sum + size(chunk), 0) <= budget) return chunks

  const documents = chunks.map((chunk) => {
    const counts = new Map()
    const count = (text, weight) => tokenize(text).forEach((token) => counts.set(token, (counts.get(token) ?? 0) + weight))
    count(chunk.heading, HEADING_WEIGHT)
    count(chunk.text, 1)
    return { counts, length: [...counts.values()].reduce((sum, n) => sum + n, 0) }
  })
  const averageLength = documents.reduce((sum, { length }) => sum + length, 0) / documents.length
  const weights = queryWeights(question, previousQuestion)

  const scores = documents.map(() => 0)
  for (const [token, weight] of weights) {
    const matches = documents.filter(({ counts }) => counts.has(token)).length
    if (!matches) continue
    const idf = Math.log(1 + (documents.length - matches + 0.5) / (matches + 0.5))
    documents.forEach(({ counts, length }, index) => {
      const frequency = counts.get(token) ?? 0
      scores[index] += weight * idf * (frequency * (K1 + 1)) / (frequency + K1 * (1 - B + B * length / averageLength))
    })
  }

  // The overview always goes in: broad questions often share no words with the document.
  const overview = Math.max(0, chunks.findIndex(({ heading }) => /개요|overview/i.test(heading)))
  scores[overview] = Infinity

  const picked = new Set()
  let used = 0
  for (const index of scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a])) {
    if (scores[index] === 0 || used + size(chunks[index]) > budget) continue
    picked.add(index)
    used += size(chunks[index])
  }
  return chunks.filter((_, index) => picked.has(index))
}
