# 포트폴리오 채팅 서버

`yoosung.dev/api/chat`에서 동작하는 Cloudflare Worker입니다. GitHub Pages는 정적 호스팅이라 Gemini API 키를 숨길 수 없으므로, 키는 이 Worker에만 둡니다.

## 동작

1. 사이트를 빌드하면 `portfolio/src/chat/knowledge.js`가 페이지별 지식베이스를 `dist/chat-kb/*.json`으로 만듭니다. 원본은 `src/data`와 `content/projects`이므로 글을 고치고 배포하면 답변에도 반영됩니다(캐시 최대 5분).
2. 채팅창은 현재 페이지(`home`, `project/<slug>`, `publication/<id>`, `publications`)와 대화를 보냅니다.
3. Worker는 그 페이지의 지식베이스에서 질문과 관련된 단락을 검색(BM25)하고, 페이지 종류별 지시문과 함께 Gemini에 전달합니다.

## 배포 (처음 한 번)

`chat-worker` 폴더에서 실행합니다.

```powershell
npx wrangler@4.172.1 login
npx wrangler@4.172.1 deploy
npx wrangler@4.172.1 secret put GEMINI_API_KEY
```

키를 묻는 줄에 Google AI Studio에서 발급한 키를 붙여 넣습니다. 이후 <https://yoosung.dev/api/chat>이 `{"ready":true}`를 반환하면 사이트에 채팅 버튼이 나타납니다. 그 전에는 버튼이 숨겨집니다.

Worker 코드를 고쳤을 때는 `npx wrangler@4.172.1 deploy`만 다시 실행합니다. GitHub Actions는 사이트만 배포합니다.

## 로컬 실행

`portfolio/.env.local`(git 제외)에 `GEMINI_API_KEY=...`를 넣고 `portfolio`에서 `npm run dev`를 실행합니다. 개발 서버가 이 Worker 코드를 직접 실행하므로 wrangler는 필요 없습니다.

## 설정

- 모델: `wrangler.toml`의 `GEMINI_MODEL`
- 요청 제한: `wrangler.toml`의 `ratelimits` (IP당 분당 10회, Cloudflare 지역별 근삿값)
- 답변 방침: `src/prompt.js`
- 대표 프로젝트, 프로젝트별 핵심 키워드, 함께 밝힐 한계: `portfolio/src/data/projectKeywords.js` (새 프로젝트를 추가하면 여기에도 키워드를 넣어야 빌드됩니다)
- 비용 상한은 Google AI Studio의 사용량 한도에서 설정합니다. 무료 등급에서는 입력 내용이 Google 제품 개선에 쓰일 수 있습니다.

테스트: `npm test`
