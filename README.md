# SNOW 글로벌 플래너 (SNOW Global Planner)

숙명여대 외국인 유학생이 학년·전공·비자 유형·한국어 수준을 입력하면, 유학생서비스팀 자료 중 해당하는 요건만 골라 학기별 계획표와 체크리스트로 정리해 주는 웹앱입니다.

2026 SNOWCHAT AI 서비스 경진대회 · 팀 플랜짜송

🔗 https://snow-global-planner.vercel.app

## 주요 기능
- **조건 입력**: 응답 언어, 학적, 학년, 전공, TOPIK, 입학 시기, 수업 트랙, 비자 유형
- **학기별 계획표**: 이번 학기·다음 학기 할 일을 근거 메뉴 경로·담당 부서와 함께 표시
- **요약 카드**: 비자 만료 D-day, 체크리스트 진행률, 이번 학기 꼭 할 일
- **체크리스트**: 체류·학업·장학별 항목, 체크 상태는 브라우저에만 저장
- **채팅**: SNOWCHAT 챗봇과 대화, 입력한 조건을 자동으로 함께 전달, 질문한 언어로 답변
- **마감 알림**: 체크리스트에서 알림을 켜면 마감 7일 전·1일 전에 웹 푸시 (아이폰은 홈 화면에 추가한 뒤)
- **공식 원문·바로가기**: 근거 메뉴 경로를 공식 페이지 링크로, 필수교육은 Snowboard 강좌로 바로 이동
- **맞춤 추천 질문**: 첫 화면에 아직 안 한 내 할 일로 만든 질문 카드
- **다국어**: 한국어·영어·중국어·베트남어·미얀마어·몽골어, 학교 공식 용어는 한국어 병기

## 구조
```
React 웹앱 (화면, 조건·체크 상태는 브라우저에만 저장)
   ↓
Vercel 서버리스 함수
   - api/chat.ts → 대화용 SNOWCHAT 챗봇
   - api/plan.ts → 계획 생성용 JSON 챗봇
   ↓
SNOWCHAT Studio 챗봇 (유학생서비스팀 공개 자료 기반)
```
- 별도 백엔드 서버와 DB는 없고, 사용자 정보를 서버에 저장하지 않습니다.
- SNOWCHAT API 키는 서버리스 함수에만 있고 브라우저에 노출되지 않습니다.

## 기술 스택
React · TypeScript · Vite · Tailwind CSS · Vercel Functions · SNOWCHAT API

## 로컬 실행
```cmd
npm install
npm run dev
```
- `npm run dev`는 목업 데이터로 화면만 실행합니다.
- 실제 SNOWCHAT API까지 테스트하려면 Vercel CLI로 환경변수를 받은 뒤 실행합니다.
```cmd
vercel env pull .env.local
vercel dev
```

## 환경변수 (Vercel)
| 이름 | 설명 |
|---|---|
| `SNOWCHAT_ENDPOINT` | 대화용 챗봇 엔드포인트 |
| `SNOWCHAT_PLAN_ENDPOINT` | 계획 생성용 JSON 챗봇 엔드포인트 |
| `SNOWCHAT_API_KEY` | SNOWCHAT API 키 |
| `USAGE_SALT` | (선택) 사용량 제한용 IP 해시 값. 없으면 `CRON_SECRET` 사용 |
| `VITE_USE_MOCK` | `false`면 실제 API 사용 |
| `VITE_FIREBASE_API_KEY` | Firebase 웹 설정 (공개 값) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase 웹 설정 (공개 값) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase 웹 설정 (공개 값) |
| `VITE_FIREBASE_APP_ID` | Firebase 웹 설정 (공개 값) |
| `VITE_FIREBASE_VAPID_KEY` | 웹 푸시 VAPID 공개키 (공개 값) |
| `FIREBASE_SERVICE_ACCOUNT` | Firebase 서비스 계정 JSON (서버 전용, Sensitive) |
| `CRON_SECRET` | 매일 마감 알림 발송(Vercel Cron) 호출 확인용 (서버 전용, Sensitive) |

## 안내
본 서비스는 유학생서비스팀 공개 자료(2026-2학기 기준)를 바탕으로 한 안내이며 공식 결정이 아닙니다. 최종 확인은 유학생서비스팀 또는 관할 출입국·외국인관서에서 해 주세요.

## 사용량 제한

접근 코드 없이 공개하는 대신, 하루 사용량을 Firestore(`usage/{날짜}`)에 세어 크레딧이 한 번에 소진되지 않게 해요. IP 원문은 저장하지 않고 해시만 저장해요. 한도는 `api/_lib/usage.ts`의 `LIMITS`에서 바꿀 수 있어요.

| 기능 | 기기당 하루 | 전체 하루 |
| --- | --- | --- |
| 계획 생성 | 10회 | 200회 |
| 질문 | 60회 | 600회 |
| 알림 등록 | 30회 | 3000회 |
| 테스트 알림 | 10회 | 500회 |
