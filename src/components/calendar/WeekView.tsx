import { BellIcon } from '../icons'
import { CAT } from './colors'
import { addDays, marksOn, spansOf, toDate, weekSegments, type Mark } from '../../utils/calendar'
import { shortDate } from '../../utils/today'
import { LOCALES } from '../../i18n'
import { getCalendarText } from '../../i18n/calendar'
import { schoolEventName, type SchoolEvent } from '../../utils/schoolCalendar'
import type { ChecklistItem, ViewLang } from '../../types'
import { dateFormat } from '../../i18n/dateFormat'

interface Props {
  lang: ViewLang
  weekStart: string // 월요일
  today: string
  items: ChecklistItem[]
  done: Record<string, boolean>
  visaExpiry?: string
  schoolEvents: SchoolEvent[] // 학교 학사일정 (학부생만, 아니면 빈 목록)
  onOpen: (id: string) => void
}

// 주 보기: 위에 이번 주에 걸친 기간 막대, 아래에 날짜별 마감·알림 카드
export default function WeekView({ lang, weekStart, today, items, done, visaExpiry, schoolEvents, onOpen }: Props) {
  const C = getCalendarText(lang)
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const segs = weekSegments(spansOf(items), days)
  const lanes = segs.reduce((n, s) => Math.max(n, s.lane + 1), 0)
  const school = weekSegments(schoolEvents, days)
  const schoolLanes = school.reduce((n, s) => Math.max(n, s.lane + 1), 0)
  const weekday = dateFormat(LOCALES[lang], { weekday: 'short' })

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-line">
      {/* 날짜 머리 (휴대폰에서는 아래 목록에 날짜를 붙여요) */}
      <div className="hidden shrink-0 grid-cols-7 border-b border-line lg:grid">
        {days.map((d) => {
          const sun = toDate(d).getDay() === 0
          return (
            <div key={d} className="border-r border-line py-2.5 text-center last:border-r-0">
              <p className={`text-xs ${sun ? 'text-alert' : 'text-gray-500'}`}>{weekday.format(toDate(d))}</p>
              <p className={`mt-0.5 text-xl font-bold ${d === today ? 'text-brand' : sun ? 'text-alert' : 'text-ink'}`}>{toDate(d).getDate()}</p>
            </div>
          )
        })}
      </div>

      {/* 기간 막대 */}
      {lanes + schoolLanes > 0 && (
        <div className="grid shrink-0 gap-y-1.5 border-b border-line p-2 lg:grid-cols-7" style={{ gridTemplateRows: `repeat(${lanes + schoolLanes}, auto)` }}>
          {segs.map((s) => (
            <button
              key={s.item.id}
              type="button"
              onClick={() => onOpen(s.item.id)}
              style={{ gridColumn: `${s.from + 1} / ${s.to + 2}`, gridRow: s.lane + 1 }}
              className={`cursor-pointer truncate rounded-sm border-l-[3px] px-2 py-1.5 text-left text-xs font-bold max-lg:!col-auto max-lg:!row-auto ${CAT[s.item.category].bar} ${
                done[s.item.id] ? 'opacity-50' : ''
              }`}
            >
              {s.item.short ?? s.item.text} · {shortDate(s.start)} ~ {shortDate(s.end)}
            </button>
          ))}
          {/* 학교 학사일정: 할 일 막대 아래 회색 */}
          {school.map((s) => (
            <p
              key={s.id}
              style={{ gridColumn: `${s.from + 1} / ${s.to + 2}`, gridRow: lanes + s.lane + 1 }}
              className="truncate rounded-sm border-l-[3px] border-gray-300 bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-500 max-lg:!col-auto max-lg:!row-auto"
            >
              {schoolEventName(s, lang)} · {s.start === s.end ? shortDate(s.start) : `${shortDate(s.start)} ~ ${shortDate(s.end)}`}
            </p>
          ))}
        </div>
      )}

      {/* 날짜별 카드 */}
      <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-7">
        {days.map((d) => {
          const marks = marksOn(d, items, done, visaExpiry)
          return (
            <div key={d} className="flex gap-3 border-b border-line p-2 last:border-b-0 lg:flex-col lg:border-b-0 lg:border-r lg:last:border-r-0">
              <p className={`w-12 shrink-0 pt-1 text-sm font-bold lg:hidden ${d === today ? 'text-brand' : 'text-gray-600'}`}>
                {weekday.format(toDate(d))} {toDate(d).getDate()}
              </p>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                {marks.map((m, k) => (
                  <Card key={k} mark={m} C={C} onOpen={onOpen} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Card({ mark, C, onOpen }: { mark: Mark; C: ReturnType<typeof getCalendarText>; onOpen: (id: string) => void }) {
  if (mark.kind === 'visa') {
    return <p className="rounded-lg border-l-[3px] border-alert bg-alert-soft px-2.5 py-2 text-xs font-bold text-alert">{C.visaExpiry}</p>
  }
  const name = mark.item.short ?? mark.item.text
  const alert = mark.kind !== 'due'
  return (
    <button
      type="button"
      onClick={() => onOpen(mark.item.id)}
      className={`cursor-pointer rounded-lg border-l-[3px] px-2.5 py-2 text-left ${alert ? 'border-[#B45309] bg-[#FDF1E3]' : 'border-alert bg-alert-soft'}`}
    >
      <span className={`flex items-center gap-1 text-[11px] font-bold ${alert ? 'text-[#B45309]' : 'text-alert'}`}>
        {alert && <BellIcon className="h-3 w-3" />}
        {alert ? `09:00 · ${mark.kind === 'alert7' ? C.alert7 : C.alert1}` : C.due}
      </span>
      <span className="mt-1 block text-[13px] font-bold leading-snug text-ink">{name}</span>
    </button>
  )
}