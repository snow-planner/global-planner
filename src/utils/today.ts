// 오늘 날짜. 시연할 때만 주소에 ?today=YYYY-MM-DD 를 붙여 기준일을 바꿀 수 있어요
// (화면에 "시연 기준일" 배지가 계속 보여요. ?today=off 로 해제)
const DEMO_TODAY_KEY = 'snow-planner:demo-today'
const DATE = /^\d{4}-\d{2}-\d{2}$/

function isValidDate(value: string) {
  return DATE.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime())
}

// 주소의 ?today= 값을 저장하거나 지워요 (main.tsx에서 한 번 호출)
export function captureDemoToday(param: string | null) {
  if (param === null) return
  try {
    if (param === 'off') localStorage.removeItem(DEMO_TODAY_KEY)
    else if (isValidDate(param)) localStorage.setItem(DEMO_TODAY_KEY, param)
  } catch {
    // 저장이 막혀도 실제 날짜로 동작해요
  }
}

export function demoToday(): string | null {
  try {
    const v = localStorage.getItem(DEMO_TODAY_KEY)
    return v && isValidDate(v) ? v : null
  } catch {
    return null
  }
}

function toDateString(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 자정 기준 오늘 (시연 기준일이 있으면 그 날)
export function todayDate(): Date {
  const demo = demoToday()
  const d = demo ? new Date(`${demo}T00:00:00`) : new Date()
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
