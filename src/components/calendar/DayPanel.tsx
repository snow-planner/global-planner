import { Link } from 'react-router-dom'
import { BellIcon, ExternalLinkIcon } from '../icons'
import { CAT } from './colors'
import { addDays, diffDays, marksOn, spansOf, toDate } from '../../utils/calendar'
import { shortDate } from '../../utils/today'
import { LOCALES, messages } from '../../i18n'
import { getCalendarText } from '../../i18n/calendar'
import { ACADEMIC_CALENDAR_URL, schoolEventName, schoolEventsOn, type SchoolEvent } from '../../utils/schoolCalendar'
import type { ChecklistItem, ViewLang } from '../../types'
import { dateFormat } from '../../i18n/dateFormat'

interface Props {
  lang: ViewLang
  day: string
  today: string
  items: ChecklistItem[]
  done: Record<string, boolean>
  visaExpiry?: string
  schoolEvents: SchoolEvent[] // 학교 학사일정 (학부생만, 아니면 빈 목록)
}

// 월 보기 오른쪽: 고른 날의 마감 · 겹치는 기간 · 알림
export default function DayPanel({ lang, day, today, items, done, visaExpiry, schoolEvents }: Props) {
  const C = getCalendarText(lang)
  const groups = messages[lang].checklist.groups
  const title = dateFormat(LOCALES[lang], { month: 'long', day: 'numeric', weekday: 'short' }).format(toDate(day))
  const n = diffDays(today, day)
  const marks = marksOn(day, items, done, visaExpiry)
  const dues = marks.flatMap((m) => (m.kind === 'due' ? [m.item] : []))
  const alerts = marks.flatMap((m) => (m.kind === 'alert7' || m.kind === 'alert1' ? [m] : []))
  const overlaps = spansOf(items).filter((s) => s.start <= day && s.end >= day && s.end !== day)
  const school = schoolEventsOn(schoolEvents, day)
  const empty = !dues.length && !alerts.length && !overlaps.length && !school.length && !marks.some((m) => m.kind === 'visa')

  return (
    <aside aria-label={title} className="rounded-2xl border border-line bg-white p-5">
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <p className="mt-0.5 text-[13px] text-gray-500">{n === 0 ? C.panel.isToday : C.panel.fromToday(n)}</p>

      {empty && <p className="mt-6 text-sm text-gray-400">{C.panel.nothing}</p>}

      {marks.some((m) => m.kind === 'visa') && (
        <p className="mt-4 rounded-xl bg-alert-soft px-4 py-3 text-sm font-bold text-alert">{C.visaExpiry}</p>
      )}

      {dues.map((item) => (
        <div key={item.id} className="mt-4 rounded-xl border-[1.5px] border-brand p-4">
          <div className="flex items-center gap-2 text-xs">
            <span className={`rounded-md px-2 py-0.5 ${CAT[item.category].tag}`}>{groups[item.category].title}</span>
            <span className="font-bold text-alert">{C.due}</span>
          </div>
          <p className={`mt-2 font-bold ${done[item.id] ? 'text-gray-400 line-through' : 'text-ink'}`}>{item.short ?? item.text}</p>
          {item.short && <p className="mt-0.5 text-xs text-gray-500">{item.text}</p>}
          {!done[item.id] && item.dueDate && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-brand">
              <BellIcon className="h-3.5 w-3.5" />
              {C.panel.alertAt(`${shortDate(addDays(item.dueDate, -7))} · ${shortDate(addDays(item.dueDate, -1))}`)}
            </p>
          )}
          <Link to={`/tasks?task=${item.id}`} className="mt-3 inline-block text-[13px] font-bold text-brand">
            {C.panel.open} →
          </Link>
        </div>
      ))}

      {alerts.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-2 text-[13px] font-semibold text-gray-600">{C.panel.alerts}</h3>
          <ul className="flex flex-col gap-2">
            {alerts.map((m) => (
              <li key={`${m.kind}-${m.item.id}`} className="flex items-center gap-2 rounded-xl bg-[#FDF1E3] px-3 py-2.5 text-[13px] font-semibold text-[#B45309]">
                <BellIcon className="h-4 w-4 shrink-0" />
                {m.item.short ?? m.item.text} · {m.kind === 'alert7' ? C.alert7 : C.alert1}
              </li>
            ))}
          </ul>
        </section>
      )}

      {overlaps.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-2 text-[13px] font-semibold text-gray-600">{C.panel.overlaps}</h3>
          <ul className="flex flex-col gap-2">
            {overlaps.map((s) => (
              <li key={s.item.id}>
                <Link to={`/tasks?task=${s.item.id}`} className={`block rounded-xl border-l-[3px] px-3 py-2.5 ${CAT[s.item.category].bar}`}>
                  <span className="block text-[13px] font-bold">{s.item.short ?? s.item.text}</span>
                  <span className="block text-xs opacity-80">
                    {shortDate(s.start)} ~ {shortDate(s.end)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {school.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-2 text-[13px] font-semibold text-gray-600">{C.school}</h3>
          <ul className="flex flex-col gap-2">
            {school.map((e) => (
              <li key={e.id} className="rounded-xl border-l-[3px] border-gray-300 bg-gray-100 px-3 py-2.5 text-gray-600">
                <span className="block text-[13px] font-bold">{schoolEventName(e, lang)}</span>
                <span className="block text-xs opacity-80">{e.start === e.end ? shortDate(e.start) : `${shortDate(e.start)} ~ ${shortDate(e.end)}`}</span>
              </li>
            ))}
          </ul>
          <a
            href={ACADEMIC_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-brand"
          >
            {C.schoolLink}
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </section>
      )}
    </aside>
  )
}