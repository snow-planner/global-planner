import { BellIcon } from '../icons'
import { CAT } from './colors'
import { marksOn, monthWeeks, spansOf, toDate, weekSegments, type Mark } from '../../utils/calendar'
import { LOCALES } from '../../i18n'
import { getCalendarText } from '../../i18n/calendar'
import { schoolEventName, type SchoolEvent } from '../../utils/schoolCalendar'
import type { ChecklistItem, ViewLang } from '../../types'
import { dateFormat } from '../../i18n/dateFormat'

interface Props {
  lang: ViewLang
  monthStart: string // 그 달 1일
  today: string
  selected: string
  items: ChecklistItem[]
  done: Record<string, boolean>
  visaExpiry?: string
  schoolEvents: SchoolEvent[] // 학교 학사일정 (학부생만, 아니면 빈 목록)
  onSelect: (day: string) => void
  onOpen: (id: string) => void
}

const BAR_H = 20 // 막대 한 줄 높이(px)
const SCHOOL_H = 16 // 학교 일정 막대 높이(px)

// 월 보기: 기간 막대(시작일~마감일) + 날짜별 마감·알림 칩
export default function MonthView({ lang, monthStart, today, selected, items, done, visaExpiry, schoolEvents, onSelect, onOpen }: Props) {
  const C = getCalendarText(lang)
  const weeks = monthWeeks(monthStart)
  const spans = spansOf(items)
  const month = toDate(monthStart).getMonth()
  const weekday = dateFormat(LOCALES[lang], { weekday: 'short' })
  const dayLabel = dateFormat(LOCALES[lang], { month: 'long', day: 'numeric', weekday: 'long' })

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto rounded-xl border border-line">
      <div className="sticky top-0 z-30 grid shrink-0 grid-cols-7 border-b border-line bg-[#F9FAFC]">
        {weeks[0].map((d, i) => (
          <p key={d} className={`py-2 text-center text-xs font-semibold ${i === 0 ? 'text-alert' : 'text-gray-500'}`}>
            {weekday.format(toDate(d))}
          </p>
        ))}
      </div>

      {weeks.map((days) => {
        const segs = weekSegments(spans, days)
        const lanes = segs.reduce((n, s) => Math.max(n, s.lane + 1), 0)
        const school = weekSegments(schoolEvents, days)
        const schoolLanes = school.reduce((n, s) => Math.max(n, s.lane + 1), 0)
        return (
          <div
            key={days[0]}
            className="grid flex-1 grid-cols-7 border-b border-line last:border-b-0"
            style={{ gridTemplateRows: `30px repeat(${lanes}, ${BAR_H + 2}px) repeat(${schoolLanes}, ${SCHOOL_H + 2}px) minmax(24px, 1fr)` }}
          >
            {/* 날짜 칸 (누르면 오른쪽에 그날 일정) */}
            {days.map((d, i) => {
              const out = toDate(d).getMonth() !== month
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => onSelect(d)}
                  aria-label={dayLabel.format(toDate(d))}
                  aria-pressed={selected === d}
                  style={{ gridColumn: i + 1, gridRow: '1 / -1' }}
                  className={`flex min-h-16 cursor-pointer items-start justify-start border-r border-line p-1 last:border-r-0 lg:min-h-[76px] ${
                    out ? 'bg-surface/60' : 'bg-white hover:bg-surface/50'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs ${
                      d === today ? 'bg-ink font-bold text-white' : out ? 'text-gray-300' : i === 0 ? 'text-alert' : 'text-gray-700'
                    }`}
                  >
                    {toDate(d).getDate()}
                  </span>
                </button>
              )
            })}

            {/* 기간 막대 */}
            {segs.map((s) => (
              <button
                key={`${s.item.id}-${days[0]}`}
                type="button"
                onClick={() => onOpen(s.item.id)}
                style={{ gridColumn: `${s.from + 1} / ${s.to + 2}`, gridRow: s.lane + 2, height: BAR_H }}
                className={`relative z-10 mx-0.5 cursor-pointer truncate rounded-sm border-l-[3px] px-1.5 text-left text-[11px] font-bold leading-[22px] ${CAT[s.item.category].bar} ${
                  done[s.item.id] ? 'opacity-50' : ''
                }`}
              >
                {s.head || s.from === 0 ? (s.item.short ?? s.item.text) : ''}
              </button>
            ))}

            {/* 학교 학사일정: 할 일 막대 아래 회색 (누르면 그 날짜가 골라져요) */}
            {school.map((s) => (
              <div
                key={`${s.id}-${days[0]}`}
                title={schoolEventName(s, lang)}
                style={{ gridColumn: `${s.from + 1} / ${s.to + 2}`, gridRow: lanes + s.lane + 2, height: SCHOOL_H }}
                className="pointer-events-none z-10 mx-0.5 truncate rounded-sm border-l-[3px] border-gray-300 bg-gray-100 px-1.5 text-[10px] font-semibold leading-[16px] text-gray-500"
              >
                {s.head || s.from === 0 ? schoolEventName(s, lang) : ''}
              </div>
            ))}

            {/* 고른 날짜 테두리: 막대보다 위에 그림 */}
            {days.includes(selected) && (
              <div
                aria-hidden="true"
                style={{ gridColumn: days.indexOf(selected) + 1, gridRow: '1 / -1' }}
                className="pointer-events-none z-20 ring-2 ring-inset ring-brand"
              />
            )}

            {/* 마감 · 알림 칩 */}
            {days.map((d, i) => {
              const marks = marksOn(d, items, done, visaExpiry)
              if (!marks.length) return null
              return (
                <div key={`m-${d}`} style={{ gridColumn: i + 1, gridRow: lanes + schoolLanes + 2 }} className="z-10 flex flex-col gap-0.5 self-start px-1 pb-1.5">
                  {marks.map((m, k) => (
                    <Chip key={k} mark={m} onOpen={onOpen} labels={C} />
                  ))}
                </div>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

function Chip({ mark, onOpen, labels: C }: { mark: Mark; onOpen: (id: string) => void; labels: ReturnType<typeof getCalendarText> }) {
  if (mark.kind === 'visa') {
    return (
      <span title={C.visaExpiry} className="truncate rounded bg-alert px-1 py-0.5 text-[10px] font-bold text-white sm:px-1.5">
        <span className="sm:hidden">!</span>
        <span className="hidden sm:inline">{C.visaExpiry}</span>
      </span>
    )
  }
  const name = mark.item.short ?? mark.item.text
  if (mark.kind === 'due') {
    return (
      <button
        type="button"
        onClick={() => onOpen(mark.item.id)}
        title={`${name} ${C.due}`}
        className="cursor-pointer truncate rounded bg-alert px-1 py-0.5 text-left text-[10px] font-bold text-white sm:px-1.5"
      >
        <span className="sm:hidden">{C.due}</span>
        <span className="hidden sm:inline">
          {name} {C.due}
        </span>
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={() => onOpen(mark.item.id)}
      title={`${name} · ${mark.kind === 'alert7' ? C.alert7 : C.alert1}`}
      className="flex cursor-pointer items-center justify-center gap-1 truncate rounded bg-[#FDF1E3] px-1 py-0.5 text-left text-[10px] font-bold text-[#B45309] sm:justify-start sm:px-1.5"
    >
      <BellIcon className="h-3 w-3 shrink-0" />
      <span className="hidden truncate sm:inline">{mark.kind === 'alert7' ? C.alert7 : C.alert1}</span>
    </button>
  )
}