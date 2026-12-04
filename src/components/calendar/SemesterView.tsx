import { CAT } from './colors'
import { addMonths, diffDays, toDate } from '../../utils/calendar'
import { daysUntil, shortDate } from '../../utils/today'
import { LOCALES, messages } from '../../i18n'
import { getCalendarText } from '../../i18n/calendar'
import { getDashboardText } from '../../i18n/dashboard'
import type { ChecklistItem, ViewLang } from '../../types'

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

// 학기 보기(간트): 할 일마다 기간 막대 · 마감만 있으면 마감 표시 · 날짜 없으면 점선
export default function SemesterView({ lang, start, today, items, done, visaExpiry, onOpen }: Props) {
  const C = getCalendarText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups
  const end = addMonths(start, MONTHS)
  const total = diffDays(start, end)
  const pct = (d: string) => Math.min(100, Math.max(0, (diffDays(start, d) / total) * 100))
  const inRange = (d: string) => d >= start && d < end
  const months = Array.from({ length: MONTHS }, (_, i) => addMonths(start, i))
  const monthFmt = new Intl.DateTimeFormat(LOCALES[lang], { month: 'short' })

  // 날짜 있는 것부터, 시작일(없으면 마감일) 순
  const rows = [...items].sort((a, b) => (a.startDate ?? a.dueDate ?? '9999').localeCompare(b.startDate ?? b.dueDate ?? '9999'))

  return (
    <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-line">
      <div className="flex min-h-full min-w-[760px] flex-col">
        <div className="sticky top-0 z-20 grid shrink-0 grid-cols-[220px_1fr] border-b border-line bg-white">
          <div />
          <div className="grid grid-cols-6">
            {months.map((m, i) => (
              <p key={m} className={`border-l border-line px-2 py-2 text-xs font-semibold text-gray-500 ${i % 2 ? 'bg-surface/60' : ''}`}>
                {toDate(m).getMonth() === 0 ? `${toDate(m).getFullYear()}. ` : ''}
                {monthFmt.format(toDate(m))}
              </p>
            ))}
          </div>
        </div>

        <div className="relative grid flex-1 grid-cols-[220px_1fr] content-start">
          {/* 달 배경 줄무늬 + 오늘 선 + 비자 만료 선 */}
          <div className="pointer-events-none absolute inset-y-0 left-[220px] right-0 grid grid-cols-6">
            {months.map((m, i) => (
              <div key={m} className={`border-l border-line ${i % 2 ? 'bg-surface/60' : ''}`} />
            ))}
            {inRange(today) && (
              <div className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: `${pct(today)}%` }}>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white">
                  {C.todayLine(shortDate(today))}
                </span>
              </div>
            )}
            {visaExpiry && inRange(visaExpiry) && (
              <div className="absolute inset-y-0 w-0.5 bg-alert" style={{ left: `${pct(visaExpiry)}%` }}>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-alert px-2 py-0.5 text-[11px] font-bold text-white">
                  {shortDate(visaExpiry)} {C.visaExpiry}
                </span>
              </div>
            )}
          </div>

          {rows.map((item) => {
            const n = item.dueDate ? daysUntil(item.dueDate) : null
            const color = CAT[item.category].bar
            const span = item.startDate && item.dueDate && item.startDate < end && item.dueDate >= start
            const dueOnly = !item.startDate && item.dueDate && inRange(item.dueDate)
            return (
              <div key={item.id} className="contents">
                <div className="border-b border-line px-4 py-2.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`rounded-md px-2 py-0.5 ${CAT[item.category].tag}`}>{groups[item.category].title}</span>
                    {n !== null && n >= 0 && <span className="font-bold text-alert">{n === 0 ? D.due.today : D.due.inDays(n)}</span>}
                  </div>
                  <p className={`mt-1.5 truncate text-[13px] font-bold ${done[item.id] ? 'text-gray-400 line-through' : 'text-ink'}`}>{item.short ?? item.text}</p>
                </div>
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
                  {!span && !dueOnly && (
                    <button
                      type="button"
                      onClick={() => onOpen(item.id)}
                      className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded border border-dashed px-2 py-1 text-[11px] font-bold ${color.replace(/bg-\S+/, 'bg-white')}`}
                    >
                      {item.due ?? C.undatedTitle} · {C.undatedTitle}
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