import type { ChecklistItem } from '../types'
import { daysUntil } from './today'

export type EventKind = 'alert7' | 'alert1' | 'due' | 'visa'

export interface ScheduleEvent {
  date: string // YYYY-MM-DD
  kind: EventKind
  item?: ChecklistItem
}

// 날짜 문자열에서 며칠 빼기
function minusDays(date: string, n: number) {
  const [y, m, d] = date.split('-').map(Number)
  const t = new Date(y, m - 1, d - n)
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}

// 홈 "다가오는 일정": 마감일 + 웹 푸시가 가는 날(D-7, D-1) + 비자 만료일
// 오늘 이후 일정만 날짜 순으로 보여줘요
export function upcomingEvents(items: ChecklistItem[], done: Record<string, boolean>, visaExpiry?: string): ScheduleEvent[] {
  const events: ScheduleEvent[] = []
  for (const item of items) {
    if (!item.dueDate || done[item.id]) continue
    events.push({ date: minusDays(item.dueDate, 7), kind: 'alert7', item })
    events.push({ date: minusDays(item.dueDate, 1), kind: 'alert1', item })
    events.push({ date: item.dueDate, kind: 'due', item })
  }
  // 비자 연장 할 일의 마감이 이미 만료일이면 만료일 줄을 따로 넣지 않아요
  if (visaExpiry && !events.some((e) => e.kind === 'due' && e.date === visaExpiry)) {
    events.push({ date: visaExpiry, kind: 'visa' })
  }
  return events.filter((e) => (daysUntil(e.date) ?? -1) >= 0).sort((a, b) => a.date.localeCompare(b.date))
}