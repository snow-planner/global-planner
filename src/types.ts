export type Lang = 'en' | 'ko' | 'zh' | 'vi' | 'my' | 'mn'
export type ViewLang = Lang
export type Visa = 'd2' | 'other' | 'none'
export type Tab = 'this' | 'next'
// 학기: 1학기(봄) · 2학기(가을)
export interface Term {
  year: number
  semester: 1 | 2
}

export interface YearMonth {
  year: number
  month: number // 1~12
}

export type Panel = 'plan' | 'checklist' | null // 오른쪽에 열린 패널 (null이면 채팅만)

export interface Conditions {
  lang: Lang
  status: 'ug' | 'grad' | 'exchange' | 'lang'
  year: string
  major: string
  topik: string
  entry: 'before' | 'after'
  track: 'korean' | 'english'
  visa: Visa
  visaExpiry: string // YYYY-MM-DD, 이 기기에만 저장
}

export interface PlanRow {
  when: string
  what: string
  source: string
  office: string
}

export interface Plan {
  mustDos: string[]
  thisSemester: PlanRow[]
  nextSemester: PlanRow[]
  checklist: ChecklistItem[]
  needsConfirmation: string[]
}

export interface ChecklistItem {
  id: string
  category: 'stay' | 'academics' | 'scholarship'
  text: string
  ko: string
  due: string
  source: string
  urgent: boolean
  link?: string // 할 일 바로가기 (학교 도메인만 사용)
  dueDate?: string // YYYY-MM-DD, 마감 알림 계산용
  short?: string // 추천 질문 카드에 쓰는 짧은 할 일 이름 (예: 필수교육 이수)
  startDate?: string // YYYY-MM-DD, 시작일 (캘린더 기간 막대용)
  steps?: string[] // 할 일을 끝내기 위한 단계 (지식자료에 나온 절차만, 최대 6개)
}

// 할 일 상태: 할 일 / 진행 중 / 완료 (칸반 3열)
export type TaskStatus = 'todo' | 'doing' | 'done'

// 브라우저에만 저장하는 진행 상태
export interface TaskProgress {
  status: TaskStatus
  steps: boolean[] // 단계별 완료 여부 (steps와 같은 순서)
}

export type ChatAction =
  | { type: 'setTab'; tab: Tab }
  | { type: 'setLang'; lang: ViewLang }

export interface ChatReply {
  text: string
  source?: string
  action?: ChatAction
}

export interface ChatMessage {
  role: 'user' | 'bot'
  text: string
  source?: string
  local?: boolean // 화면에만 보이고 API로는 안 보내는 메시지
}