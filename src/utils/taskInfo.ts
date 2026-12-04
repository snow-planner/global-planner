import type { ChecklistItem } from '../types'
import { daysUntil } from './today'

// 비자 연장 할 일은 칸반 맨 위에 고정해요
const VISA_TASK = /비자.*연장|체류.*연장|D-2.*연장|visa extension/i
export function isVisaTask(item: ChecklistItem) {
  return VISA_TASK.test(`${item.ko} ${item.text}`)
}

// 카드 오른쪽 위 마감 표시: D-n / 오늘 마감 / 마감 지남 (빨간색) · 날짜가 없으면 "학기 초" 같은 글자 (회색)
export function dueBadge(item: ChecklistItem, t: { inDays: (n: number) => string; today: string; overdue: string }) {
  const n = item.dueDate ? daysUntil(item.dueDate) : null
  if (n === null) return { text: item.due, urgent: false }
  if (n < 0) return { text: t.overdue, urgent: true }
  if (n === 0) return { text: t.today, urgent: true }
  return { text: t.inDays(n), urgent: true }
}