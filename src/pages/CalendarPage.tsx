import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRightIcon } from '../components/icons'
import { CAT } from '../components/calendar/colors'
import MonthView from '../components/calendar/MonthView'
import WeekView from '../components/calendar/WeekView'
import SemesterView from '../components/calendar/SemesterView'
import DayPanel from '../components/calendar/DayPanel'
import { usePlanner } from '../hooks/usePlanner'
import { addDays, addMonths, halfYearStart, startOfWeek, toDate } from '../utils/calendar'
import { shortDate, todayString } from '../utils/today'
import { LOCALES, messages } from '../i18n'
import { getCalendarText, type CalendarView } from '../i18n/calendar'
import { schoolEventsFor } from '../utils/schoolCalendar'
import { dateFormat } from '../i18n/dateFormat'

const VIEWS: CalendarView[] = ['month', 'week', 'semester']

// 캘린더: 월 / 주 / 학기 보기
export default function CalendarPage() {
  const { conditions, lang, ready, items, done } = usePlanner()
  const C = getCalendarText(lang)
  const groups = messages[lang].checklist.groups
  const navigate = useNavigate()
  const today = todayString()
  const visaExpiry = conditions.visa === 'd2' && conditions.visaExpiry ? conditions.visaExpiry : undefined
  const schoolEvents = schoolEventsFor(conditions.status)

  const [view, setView] = useState<CalendarView>('month')
  const [anchor, setAnchor] = useState(today) // 지금 보고 있는 날짜 (이전·다음으로 이동)
  const [selected, setSelected] = useState(today)

  const monthStart = addMonths(anchor, 0)
  const weekStart = startOfWeek(anchor, 1)
  const semStart = halfYearStart(anchor)
  // 이미 오늘이 들어 있는 기간을 보고 있으면 [오늘] 버튼을 흐리게 해요
  const atToday =
    view === 'month'
      ? monthStart === addMonths(today, 0) && selected === today
      : view === 'week'
        ? weekStart === startOfWeek(today, 1)
        : semStart === halfYearStart(today)
  const undated = items.filter((i) => !i.dueDate)
  const open = (id: string) => navigate(`/tasks?task=${id}`)

  // 날짜가 아직 없는 할 일 목록 (월 보기 오른쪽 칸 · 학기 보기에는 점선으로 같이 나옴)
  const undatedList = undated.length > 0 && (
    <div>
      <h3 className="mb-2 text-[13px] font-semibold text-gray-600">{C.undatedTitle}</h3>
      <ul className="flex flex-wrap gap-2">
        {undated.map((i) => (
          <li key={i.id}>
            <button
              type="button"
              onClick={() => open(i.id)}
              className={`cursor-pointer rounded-lg border border-dashed px-2.5 py-1.5 text-left text-xs font-semibold ${CAT[i.category].bar.replace(/bg-\S+/, 'bg-white')} ${done[i.id] ? 'line-through opacity-50' : ''}`}
            >
              {i.short ?? i.text} · {i.due}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
  const move = (dir: 1 | -1) => {
    if (view === 'month') setAnchor(addMonths(anchor, dir))
    if (view === 'week') setAnchor(addDays(anchor, dir * 7))
    if (view === 'semester') setAnchor(addMonths(semStart, dir * 6))
  }

  const title =
    view === 'month'
      ? dateFormat(LOCALES[lang], { year: 'numeric', month: 'long' }).format(toDate(monthStart))
      : view === 'week'
        ? `${shortDate(weekStart)} ~ ${shortDate(addDays(weekStart, 6))}`
        : `${toDate(semStart).getFullYear()}.${toDate(semStart).getMonth() + 1} ~ ${toDate(addMonths(semStart, 5)).getFullYear()}.${toDate(addMonths(semStart, 5)).getMonth() + 1}`

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className={`grid w-full gap-5 px-4 py-4 lg:h-full lg:px-8 lg:py-5 ${view === 'month' ? 'lg:grid-cols-[minmax(0,1fr)_320px]' : ''}`}>
        <section className="flex min-h-0 min-w-0 flex-col rounded-2xl border border-line bg-white p-4 lg:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="mr-2 text-xl font-bold text-ink">{title}</h2>
            <button type="button" onClick={() => move(-1)} aria-label={C.prev} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-line hover:bg-surface">
              <ChevronRightIcon className="h-4 w-4 rotate-180" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={C.next} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-line hover:bg-surface">
              <ChevronRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={atToday}
              onClick={() => {
                setAnchor(today)
                setSelected(today)
              }}
              className="h-9 cursor-pointer rounded-lg border border-line px-3 text-[13px] hover:bg-surface disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent"
            >
              {C.today}
            </button>

            <div role="tablist" className="ml-auto grid grid-cols-3 gap-1 rounded-xl bg-surface p-1">
              {VIEWS.map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={`h-8 cursor-pointer rounded-lg px-3 text-[13px] ${view === v ? 'bg-brand font-bold text-white' : 'text-gray-600 hover:bg-white'}`}
                >
                  {C.views[v]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
            {(['stay', 'academics', 'scholarship'] as const).map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${CAT[c].dot}`} />
                {groups[c].title}
              </span>
            ))}
           {view !== 'semester' && schoolEvents.length > 0 && (
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-gray-300" />
                {C.school}
              </span>
            )}
            <span className="text-gray-400">· {view === 'semester' ? C.undated : C.legend}</span>
          </div>

          {/* 남는 세로 공간을 다 채우고, 넘치면 이 안에서만 스크롤 */}
          <div className="mt-4 flex min-h-0 flex-1 flex-col">
            {!ready ? (
              <div className="h-96 animate-pulse rounded-xl bg-surface" />
            ) : view === 'month' ? (
              <MonthView
                lang={lang}
                monthStart={monthStart}
                today={today}
                selected={selected}
                items={items}
                done={done}
                visaExpiry={visaExpiry}
                schoolEvents={schoolEvents}
                onSelect={setSelected}
                onOpen={open}
              />
            ) : view === 'week' ? (
            <WeekView lang={lang} weekStart={weekStart} today={today} items={items} done={done} visaExpiry={visaExpiry} schoolEvents={schoolEvents} onOpen={open} /> 
            ) : (
              <SemesterView lang={lang} start={semStart} today={today} items={items} done={done} visaExpiry={visaExpiry} onOpen={open} />
            )}
          </div>

          {view !== 'month' && <p className="mt-3 shrink-0 text-xs text-gray-400">{view === 'week' ? C.weekNote : C.semesterNote}</p>}
        </section>

        {view === 'month' && ready && (
          <div className="flex min-h-0 flex-col gap-4 lg:overflow-y-auto">
            <DayPanel lang={lang} day={selected} today={today} items={items} done={done} visaExpiry={visaExpiry} schoolEvents={schoolEvents} />
            {undatedList && <div className="rounded-2xl border border-line bg-white p-5">{undatedList}</div>}
          </div>
        )}
      </div>
    </div>
  )
}