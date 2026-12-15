import type { QuickLinkKey } from './i18n/home'
import type { ProgressMap } from './utils/progress'
import type { Conditions, Lang, Term, YearMonth } from './types'

// 화면 주소
export const ROUTES = {
  start: '/', // 처음 조건 입력
  home: '/home',
  calendar: '/calendar',
  tasks: '/tasks',
  chat: '/chat',
  // 예전 주소 (이미 보낸 알림·홈 화면 앱 링크가 깨지지 않게 새 주소로 보내요)
  oldPlan: '/plan',
  oldChecklist: '/checklist',
} as const

// 비자 연장은 만료일 몇 개월 전부터 신청할 수 있는지
export const VISA_APPLY_MONTHS_BEFORE = 4

// 챗봇에 보내는 최근 대화 개수 (서버는 최대 30개까지 받아요)
export const CHAT_HISTORY_LIMIT = 20

export const STORAGE_KEYS = {
  conditions: 'snow-planner:conditions',
} as const

// 학기가 바뀌면 여기만 고쳐요
export const TERMS = {
  current: { year: 2026, semester: 2 },
  next: { year: 2027, semester: 1 },
} as const satisfies Record<'current' | 'next', Term>

// 자료 기준 학기 (지금은 이번 학기와 같아요)
export const DATA_TERM: Term = TERMS.current

// 입학 시기 기준 (이 달부터 입학하면 '이후')
export const ENTRY_CUTOFF: YearMonth = { year: 2025, month: 9 }

export const defaultConditions: Conditions = {
  lang: 'en',
  status: 'ug',
  year: '2',
  major: '',
  topik: '3',
  entry: 'after',
  track: 'korean',
  visa: 'd2',
  visaExpiry: '', // 비어 있으면 D-day를 숨기고 챗봇에도 안 보내요
}

export const defaultChecklistDone: ProgressMap = {}

// 언어 선택 목록 (조건 입력 · 상단바에서 같이 써요)
export const LANG_OPTIONS: { value: Lang; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'ko', label: '한국어' },
  { value: 'zh', label: '中文' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'my', label: 'မြန်မာ' },
  { value: 'mn', label: 'Монгол' },
]
// 근거 메뉴 경로 → 공식 페이지 주소 (지식자료 문서의 "URL" 줄에서 그대로 가져온 주소만)
// match: 근거 글자에 들어 있는 메뉴 이름. 긴 것부터 비교해요
const ISS = 'https://iss.sookmyung.ac.kr/iss'
export const SOURCE_LINKS: { match: string; url: string }[] = [
  { match: '외국인 필수 과목', url: `${ISS}/academics/mandatory-course.do` },
  { match: '필수 학점', url: `${ISS}/academics/required-credits.do` },
  // 토픽 지식자료는 출처에 여러 페이지가 같이 적혀 있어서, 가장 포괄적인 주요 안내를 먼저 비교해요
  { match: '토픽관련 주요 안내', url: `${ISS}/academics/regarding-topics.do` },
  { match: '토픽 관련 주요 안내', url: `${ISS}/academics/regarding-topics.do` },
  { match: '토픽 성적표 업로드', url: `${ISS}/academics/score-reports.do` },
  { match: '토픽 특강', url: `${ISS}/academics/support-programs.do` },
  { match: '토픽(TOPIK)', url: `${ISS}/academics/regarding-topics.do` },
  { match: '학적 변동 > 졸업', url: `${ISS}/academics/graduate.do` },
  { match: '졸업', url: `${ISS}/academics/graduate.do` },
  { match: '비자 연장', url: `${ISS}/visa/visa-extension.do` },
  { match: '장학금 > 대학원', url: `${ISS}/campus-life/graduate-school.do` },
  { match: '장학금(대학원)', url: `${ISS}/campus-life/graduate-school.do` },
  { match: '장학금 > 학부', url: `${ISS}/campus-life/department.do` },
  { match: '장학금(학부)', url: `${ISS}/campus-life/department.do` },
  { match: '외국인유학생 필수교육', url: `${ISS}/academics/international-students.do` },
  { match: '학사일정', url: 'https://www.sookmyung.ac.kr/kr/university-life/academic-calendar.do' },
]

// 할 일 단위 바로가기: 이 할 일은 안내 페이지 대신 실제로 하는 곳으로 보내요
// match: 체크리스트 항목의 ko(한국어 공식 용어)나 할 일 글자에 들어 있는 말
const SNOWBOARD_REQUIRED_EDU = 'https://snowboard.sookmyung.ac.kr/course/view.php?id=87292' // 필수교육 문서의 "교육 수강 사이트"
export const TASK_LINKS: { match: string; url: string }[] = [
  { match: '한국생활법령교육', url: SNOWBOARD_REQUIRED_EDU },
  { match: '성폭력예방교육', url: SNOWBOARD_REQUIRED_EDU },
  { match: '필수교육', url: SNOWBOARD_REQUIRED_EDU },
]

// 홈 "자주 가는 곳": 지식자료에 나온 주소만 써요 (포털·학사일정·수강신청·시간표는 지식자료에 주소가 없어서 아직 뺐어요)
export const QUICK_LINKS: { key: QuickLinkKey; url: string }[] = [
  { key: 'snowboard', url: SNOWBOARD_REQUIRED_EDU },
  { key: 'visa', url: `${ISS}/visa/visa-extension.do` },
  { key: 'credits', url: `${ISS}/academics/required-credits.do` },
  { key: 'courses', url: `${ISS}/academics/mandatory-course.do` },
  { key: 'topik', url: `${ISS}/academics/regarding-topics.do` },
  { key: 'scholarship', url: `${ISS}/campus-life/department.do` },
]

// 링크는 이 도메인일 때만 열어요 (AI가 만든 엉뚱한 주소 차단)
export const ALLOWED_LINK_HOSTS = ['sookmyung.ac.kr']
