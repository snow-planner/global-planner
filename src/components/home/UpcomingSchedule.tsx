import { Link } from 'react-router-dom'
import type { ScheduleEvent } from '../../utils/schedule'
import { LOCALES, messages } from '../../i18n'
import { formatDate, getDday } from '../../utils/dday'
import { getHomeText } from '../../i18n/home'
import { ROUTES } from '../../constants'
import type { ViewLang } from '../../types'
import { dateFormat } from '../../i18n/dateFormat'

interface Props {
  lang: ViewLang
  ready: boolean
  events: ScheduleEvent[]
}

const MAX_EVENTS = 5

// 홈 오른쪽 "다가오는 일정": 마감일과 알림이 가는 날을 날짜 순으로
export default function UpcomingSchedule({ lang, ready, events }: Props) {
  const H = getHomeText(lang)
  const month = dateFormat(LOCALES[lang], { month: 'short' })

  const L = messages[lang].planner
  // 비자 만료일 아래: 지금 연장 신청 가능한지
  const visaSub = (date: string) => {
    const d = getDday(date)
    if (d.expired) return L.expired
    return d.windowOpen ? L.open : L.opens(formatDate(d.opens, lang))
  }

  const title = (e: ScheduleEvent) => {
    const name = e.item?.short ?? e.item?.text ?? ''
    if (e.kind === 'alert7') return H.event.alert7(name)
    if (e.kind === 'alert1') return H.event.alert1(name)
    if (e.kind === 'due') return H.event.due(name)
    return H.event.visa
  }

  return (
    <section aria-labelledby="home-schedule" className="rounded-2xl border border-line bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="home-schedule" className="text-base font-bold text-ink">
          {H.schedule}
        </h2>
        <Link to={ROUTES.calendar} className="text-[13px] font-semibold text-brand">
          {H.toCalendar} →
        </Link>
      </div>

      {ready && events.length === 0 && <p className="text-sm text-gray-500">{H.noSchedule}</p>}

      <ul className="flex flex-col gap-3">
        {events.slice(0, MAX_EVENTS).map((e) => {
          const [y, m, d] = e.date.split('-').map(Number)
          const red = e.kind === 'visa'
          return (
            <li key={`${e.kind}-${e.item?.id ?? 'visa'}`} className="flex items-center gap-3">
              <span
                className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl ${red ? 'bg-alert-soft text-alert' : 'bg-brand-soft text-brand'}`}
              >
                <span className="text-[10px] font-semibold leading-3">{month.format(new Date(y, m - 1, d))}</span>
                <span className="text-lg font-bold leading-5">{d}</span>
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-ink">{title(e)}</span>
                {(e.kind === 'alert7' || e.kind === 'alert1') && <span className="block text-xs text-gray-500">{H.event.pushMeta}</span>}
                {e.kind === 'visa' && <span className="block text-xs text-gray-500">{visaSub(e.date)}</span>}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}