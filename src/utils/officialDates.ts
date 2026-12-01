import type { ChecklistItem, Conditions, ViewLang } from '../types'

// 학교 공식 일정표: AI 답변에 마감일이 빠져도, 담당 부서가 공지한 마감일은 여기서 채워요.
// AI는 날짜를 추측하지 않고, 날짜는 학교가 관리하는 이 표를 기준으로 해요 (학기마다 담당 부서가 갱신).
interface OfficialTask {
  match: RegExp // 할 일 문장(text, ko)에서 찾을 말
  dueDate?: string // 공지된 마감일 YYYY-MM-DD
  visaExpiry?: boolean // 마감일 = 내 체류만료일
  short: Partial<Record<ViewLang, string>> // 추천 질문 카드에 쓰는 짧은 이름
}

const OFFICIAL_TASKS: OfficialTask[] = [
  {
    // 유학생서비스팀 외국인유학생 필수교육 공지 · Snowboard 필수교육 강좌 (2026-2학기 2026.10.7 ~ 11.30 23:59)
    match: /필수\s?교육|생활\s?법령|성폭력\s?예방|Life and Laws|Sexual Violence/i,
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

export function withOfficialDates(items: ChecklistItem[], conditions: Conditions, lang: ViewLang): ChecklistItem[] {
  return items.map((item) => {
    const task = OFFICIAL_TASKS.find((t) => t.match.test(`${item.text} ${item.ko}`))
    if (!task) return item
    const expiry = task.visaExpiry && conditions.visa === 'd2' ? conditions.visaExpiry : undefined
    const dueDate = item.dueDate ?? task.dueDate ?? (expiry || undefined)
    const short = item.short ?? task.short[lang]
    return { ...item, ...(dueDate ? { dueDate } : {}), ...(short ? { short } : {}) }
  })
}
