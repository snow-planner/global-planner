import type { ChecklistItem, Conditions, ViewLang } from '../types'
import { VISA_APPLY_MONTHS_BEFORE } from '../constants'
import { toKey } from './calendar'

// 학교 공식 일정표: AI 답변에 마감일이 빠져도, 담당 부서가 공지한 마감일은 여기서 채워요.
// AI는 날짜를 추측하지 않고, 날짜는 학교가 관리하는 이 표를 기준으로 해요 (학기마다 담당 부서가 갱신).
interface OfficialTask {
  match: RegExp // 할 일 문장(text, ko)에서 찾을 말
  startDate?: string // 공지된 시작일 YYYY-MM-DD
  dueDate?: string // 공지된 마감일 YYYY-MM-DD
  visaExpiry?: boolean // 마감일 = 내 체류만료일
  short: Partial<Record<ViewLang, string>> // 추천 질문 카드에 쓰는 짧은 이름
}

const OFFICIAL_TASKS: OfficialTask[] = [
  {
    // 유학생서비스팀 외국인유학생 필수교육 공지 · Snowboard 필수교육 강좌 (2026-2학기 2026.10.7 ~ 11.30 23:59)
    match: /필수\s?교육|생활\s?법령|성폭력\s?예방|Life and Laws|Sexual Violence/i,
    startDate: '2026-10-07',
    dueDate: '2026-11-30',
    short: { ko: '필수교육 이수', en: 'Mandatory training' },
  },
  {
    match: /비자.*연장|체류.*연장|D-2.*연장|visa extension/i,
    visaExpiry: true,
    short: { ko: '비자 연장 신청', en: 'Visa extension' },
  },
  {
    match: /학점|credits/i,
    short: { ko: '학점 확인', en: 'Credit check' },
  },
  {
    match: /TOPIK|토픽/i,
    short: { ko: 'TOPIK 준비', en: 'TOPIK prep' },
  },
]

// 만료일에서 몇 개월 전 날짜 (YYYY-MM-DD)
function monthsBefore(date: string, months: number) {
  const [y, m, d] = date.split('-').map(Number)
  const target = new Date(y, m - 1 - months, 1)
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  target.setDate(Math.min(d, lastDay)) // 8/31의 4개월 전 → 4/30
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`
}

export function withOfficialDates(items: ChecklistItem[], conditions: Conditions, lang: ViewLang): ChecklistItem[] {
  const today = toKey(new Date())
  return items.map((item) => {
    const task = OFFICIAL_TASKS.find((t) => t.match.test(`${item.text} ${item.ko}`))
    if (!task) return item
    const expiry = task.visaExpiry && conditions.visa === 'd2' ? conditions.visaExpiry : undefined
    // 공지된 기간이 이미 끝났으면 다음 학기 할 일이라서 이번 학기 날짜를 채우지 않아요
    const official = task.dueDate && task.dueDate < today ? undefined : task
    const dueDate = item.dueDate ?? official?.dueDate ?? (expiry || undefined)
    // 비자 연장은 만료일 4개월 전부터 신청할 수 있어요
    const startDate = item.startDate ?? official?.startDate ?? (expiry ? monthsBefore(expiry, VISA_APPLY_MONTHS_BEFORE) : undefined)
    const short = item.short ?? task.short[lang]
    return { ...item, ...(dueDate ? { dueDate } : {}), ...(startDate ? { startDate } : {}), ...(short ? { short } : {}) }
  })
}