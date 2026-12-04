import type { ChecklistItem } from '../types'

// 날짜 문자열(YYYY-MM-DD) ↔ Date (모두 그 지역 자정 기준)
export function toDate(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export function toKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export function addDays(s: string, n: number) {
  const d = toDate(s)
  d.setDate(d.getDate() + n)
  return toKey(d)
}
export function addMonths(s: string, n: number) {
  const d = toDate(s)
  return toKey(new Date(d.getFullYear(), d.getMonth() + n, 1))
}
export function diffDays(a: string, b: string) {
  return Math.round((toDate(b).getTime() - toDate(a).getTime()) / 86_400_000)
}

// 그 주의 시작일 (weekStart: 0 = 일요일, 1 = 월요일)
export function startOfWeek(s: string, weekStart: 0 | 1) {
  const d = toDate(s)
  const shift = (d.getDay() - weekStart + 7) % 7
  return addDays(s, -shift)
}

// 월 보기: 그 달이 들어가는 주들 (일요일 시작, 7일씩)
export function monthWeeks(monthStart: string): string[][] {
  const first = startOfWeek(monthStart, 0)
  const next = addMonths(monthStart, 1)
  const weeks: string[][] = []
  for (let w = first; w < next; w = addDays(w, 7)) {
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(w, i)))
  }
  return weeks
}

// 학기 보기 기본 범위: 3~8월 또는 9~2월 (6개월)
export function halfYearStart(s: string) {
  const d = toDate(s)
  const m = d.getMonth() + 1
  if (m >= 3 && m <= 8) return toKey(new Date(d.getFullYear(), 2, 1))
  return toKey(new Date(m >= 9 ? d.getFullYear() : d.getFullYear() - 1, 8, 1))
}

// 기간 막대: 시작일과 마감일이 모두 있는 할 일
export interface Span {
  item: ChecklistItem
  start: string
  end: string
}
export function spansOf(items: ChecklistItem[]): Span[] {
  return items
    .filter((i) => i.startDate && i.dueDate && i.startDate <= i.dueDate)
    .map((i) => ({ item: i, start: i.startDate as string, end: i.dueDate as string }))
}

// 한 줄(주)에 걸치는 막대를 겹치지 않게 층(lane)으로 나눠요 (할 일 막대 · 학교 일정 막대 둘 다 써요)
export type Segment<T extends { start: string; end: string } = Span> = T & {
  from: number // 0~6 칸
  to: number
  lane: number
  head: boolean // 이 줄에서 시작하는지 (이름을 붙일지)
}
export function weekSegments<T extends { start: string; end: string }>(spans: T[], days: string[]): Segment<T>[] {
  const first = days[0]
  const last = days[days.length - 1]
  const lanes: number[] = [] // 층마다 마지막으로 쓴 칸
  return spans
    .filter((s) => s.start <= last && s.end >= first)
    .sort((a, b) => a.start.localeCompare(b.start) || b.end.localeCompare(a.end))
    .map((s) => {
      const from = Math.max(0, diffDays(first, s.start))
      const to = Math.min(days.length - 1, diffDays(first, s.end))
      let lane = lanes.findIndex((end) => end < from)
      if (lane === -1) lane = lanes.length
      lanes[lane] = to
      return { ...s, from, to, lane, head: s.start >= first }
    })
}

// 하루에 붙는 표시: 마감 · 알림(D-7, D-1) · 비자 만료
export type Mark = { kind: 'due' | 'alert7' | 'alert1'; item: ChecklistItem } | { kind: 'visa' }
export function marksOn(day: string, items: ChecklistItem[], done: Record<string, boolean>, visaExpiry?: string): Mark[] {
  const marks: Mark[] = []
  for (const item of items) {
    if (!item.dueDate) continue
    if (item.dueDate === day) marks.push({ kind: 'due', item })
    if (done[item.id]) continue // 완료한 일은 알림이 안 가요
    if (addDays(item.dueDate, -7) === day) marks.push({ kind: 'alert7', item })
    if (addDays(item.dueDate, -1) === day) marks.push({ kind: 'alert1', item })
  }
  if (visaExpiry === day && !marks.some((m) => m.kind === 'due' && m.item.dueDate === visaExpiry)) marks.push({ kind: 'visa' })
  return marks
}