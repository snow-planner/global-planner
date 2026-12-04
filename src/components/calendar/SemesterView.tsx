import { CAT } from './colors'
import { addMonths, diffDays, toDate } from '../../utils/calendar'
import { daysUntil, shortDate } from '../../utils/today'
import { LOCALES, messages } from '../../i18n'
import { getCalendarText } from '../../i18n/calendar'
import { getDashboardText } from '../../i18n/dashboard'
import type { ChecklistItem, ViewLang } from '../../types'
import { dateFormat } from '../../i18n/dateFormat'

interface Props {
  lang: ViewLang
  start: string // 첫 달 1일 (6개월)
  today: string
  items: ChecklistItem[]
  done: Record<string, boolean>
  visaExpiry?: string
  onOpen: (id: string) => void
}

const MONTHS = 6

// 학기 보기(간트): 할 일마다 기간 막대 · 마감만 있으면 마감 표시 · 날짜 없으면 이름 칸에 "날짜 미정"
export default function SemesterView({ lang, start, today, items, done, visaExpiry, onOpen }: Props) {
  const C = getCalendarText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups
  const end = addMonths(start, MONTHS)
  const total = diffDays(start, end)
  const pct = (d: string) => Math.min(100, Math.max(0, (diffDays(start, d) / total) * 100))
  const inRange = (d: string) => d >= start && d < end
  const months = Array.from({ length: MONTHS }, (_, i) => addMonths(start, i))
  const monthFmt = dateFormat(LOCALES[lang], { month: 'short' })

  // 날짜 있는 것부터, 시작일(없으면 마감일) 순
  const rows = [...items].sort((a, b) => (a.startDate ?? a.dueDate ?? '9999').localeCompare(b.startDate ?? b.dueDate ?? '9999'))

  return (
    <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-line">
      <div className="flex min-h-full min-w-[640px] flex-col sm:min-w-[760px]">
        <div className="sticky top-0 z-30 grid shrink-0 grid-cols-[140px_1fr] border-b border-line bg-white sm:grid-cols-[220px_1fr]">
          {/* 옆으로 밀어도 이름 칸은 고정 */}
          <div className="sticky left-0 z-30 bg-white" />
          <div className="relative grid grid-cols-6">
            {/* 오늘 · 비자 만료 표시는 머리줄에 (아래 줄과 겹치지 않게) */}
            {inRange(today) && (
              <span
                className="absolute bottom-1 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white"
                style={{ left: `${pct(today)}%` }}
              >
                {C.todayLine(shortDate(today))}
              </span>
            )}
            {visaExpiry && inRange(visaExpiry) && (
              <span
                className="absolute bottom-1 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-alert px-2 py-0.5 text-[11px] font-bold text-white"
                style={{ left: `${pct(visaExpiry)}%` }}
              >
                {shortDate(visaExpiry)} {C.visaExpiry}
              </span>
            )}
            {months.map((m, i) => (
              <p key={m} className={`border-l border-line px-2 pb-8 pt-2 text-xs font-semibold text-gray-500 ${i % 2 ? 'bg-surface/60' : ''}`}>
                {toDate(m).getMonth() === 0 ? `${toDate(m).getFullYear()}. ` : ''}
                {monthFmt.format(toDate(m))}
              </p>
            ))}
          </div>
        </div>

        <div className="relative grid flex-1 grid-cols-[140px_1fr] content-start sm:grid-cols-[220px_1fr]">
          {/* 달 배경 줄무늬 */}
          <div className="pointer-events-none absolute inset-y-0 left-[140px] right-0 grid grid-cols-6 sm:left-[220px]">
            {months.map((m, i) => (
              <div key={m} className={`border-l border-line ${i % 2 ? 'bg-surface/60' : ''}`} />
            ))}
          </div>

          {/* 오늘 선 · 비자 만료 선: 막대보다 위, 이름 칸보다 아래 */}
          <div className="pointer-events-none absolute inset-y-0 left-[140px] right-0 z-[15] sm:left-[220px]">
            {inRange(today) && <div className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: `${pct(today)}%` }} />}
            {visaExpiry && inRange(visaExpiry) && <div className="absolute inset-y-0 w-0.5 bg-alert" style={{ left: `${pct(visaExpiry)}%` }} />}
          </div>

          {rows.map((item) => {
            const n = item.dueDate ? daysUntil(item.dueDate) : null
            const color = CAT[item.category].bar
            const span = item.startDate && item.dueDate && item.startDate < end && item.dueDate >= start
            const dueOnly = !item.startDate && item.dueDate && inRange(item.dueDate)
            return (
              <div key={item.id} className="contents">
                {/* 왼쪽 이름 칸: 눌러도 상세가 열려요 */}
                <button
                  type="button"
                  onClick={() => onOpen(item.id)}
                  className="sticky left-0 z-20 min-w-0 cursor-pointer border-b border-r border-line bg-white px-3 py-2.5 text-left hover:bg-[#F9FAFC] sm:px-4"
                >
                  <span className="flex items-center gap-2 text-xs">
                    <span className={`rounded-md px-2 py-0.5 ${CAT[item.category].tag}`}>{groups[item.category].title}</span>
                    {n !== null && n >= 0 && <span className="font-bold text-alert">{n === 0 ? D.due.today : D.due.inDays(n)}</span>}
                  </span>
                  <span className={`mt-1.5 block truncate text-[13px] font-bold ${done[item.id] ? 'text-gray-400 line-through' : 'text-ink'}`}>{item.short ?? item.text}</span>
                  {/* 날짜가 아직 없으면 막대 대신 여기에 적어요 */}
                  {!item.dueDate && (
                    <span className="mt-0.5 block truncate text-[11px] text-gray-400">
                      {C.undatedTitle}
                      {item.due ? ` · ${item.due}` : ''}
                    </span>
                  )}
                </button>
                <div className="relative z-10 border-b border-line">
                  {span && (
                    <button
                      type="button"
                      onClick={() => onOpen(item.id)}
                      style={{ left: `${pct(item.startDate as string)}%`, width: `${Math.max(1.5, pct(item.dueDate as string) - pct(item.startDate as string))}%` }}
                      className={`absolute top-1/2 h-7 -translate-y-1/2 cursor-pointer truncate rounded-sm border-l-[3px] px-2 text-left text-[11px] font-bold ${color} ${done[item.id] ? 'opacity-50' : ''}`}
                    >
                      {shortDate(item.startDate as string)} ~ {shortDate(item.dueDate as string)}
                    </button>
                  )}
                  {dueOnly && (
                    <button
                      type="button"
                      onClick={() => onOpen(item.id)}
                      style={{ left: `${pct(item.dueDate as string)}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded bg-alert px-2 py-1 text-[11px] font-bold text-white"
                    >
                      {C.due} {shortDate(item.dueDate as string)}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}