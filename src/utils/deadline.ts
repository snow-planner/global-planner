import type { ChecklistItem } from '../types'
import { daysUntil } from './today'

// 마감이 가까운 순서: ① 마감일이 남은 항목(가까운 순) ② 마감일 없는 급한 항목 ③ 나머지 ④ 마감이 지난 항목
function rank(item: ChecklistItem): [number, number] {
  const d = item.dueDate ? daysUntil(item.dueDate) : null
  if (d !== null && d >= 0) return [0, d]
  if (d !== null && d < 0) return [3, -d]
  return [item.urgent ? 1 : 2, 0]
}

export function byDeadline(a: ChecklistItem, b: ChecklistItem) {
  const [ga, va] = rank(a)
  const [gb, vb] = rank(b)
  return ga - gb || va - vb
}

export function isOverdue(item: ChecklistItem) {
  const d = item.dueDate ? daysUntil(item.dueDate) : null
  return d !== null && d < 0
}
