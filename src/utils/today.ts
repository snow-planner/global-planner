// 오늘 날짜 관련 도우미 (항상 실제 날짜 기준)
const DATE = /^\d{4}-\d{2}-\d{2}$/

function isValidDate(value: string) {
  return DATE.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime())
}

function toDateString(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 자정 기준 오늘
export function todayDate(): Date {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export function todayString(): string {
  return toDateString(todayDate())
}

// 오늘부터 그 날짜까지 남은 날 수 (지났으면 음수, 날짜가 이상하면 null)
export function daysUntil(date: string): number | null {
  if (!isValidDate(date)) return null
  const end = new Date(`${date}T00:00:00`)
  return Math.round((end.getTime() - todayDate().getTime()) / 86_400_000)
}

// "11/30"처럼 짧게
export function shortDate(date: string): string {
  const [, m, d] = date.split('-').map(Number)
  return `${m}/${d}`
}