import { Link } from 'react-router-dom'
import { usePlanner } from '../hooks/usePlanner'
import { daysUntil, shortDate } from '../utils/today'
import { getDashboardText } from '../i18n/dashboard'
import { getNavText } from '../i18n/nav'
import { ROUTES } from '../constants'
import type { ChecklistItem } from '../types'

// 홈: 지금은 뼈대만 (다음 단계에서 비자 카운트다운 · 지금 할 일 카드 · 바로가기 추가)
export default function HomePage() {
  const { lang, ready, upcoming, ask } = usePlanner()
  const D = getDashboardText(lang)
  const N = getNavText(lang)
  const now = upcoming[0]
  const next = upcoming.slice(1, 6)

  const dueLabel = (item: ChecklistItem) => {
    if (!item.dueDate) return item.due
    const n = daysUntil(item.dueDate)
    if (n === null) return item.due
    return `${n === 0 ? D.due.today : D.due.inDays(n)} · ${shortDate(item.dueDate)}`
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 lg:px-8">
        {/* 지금 할 일 */}
        <section aria-labelledby="home-now" className="rounded-2xl bg-brand-soft p-5">
          <h2 id="home-now" className="text-xs font-bold text-brand">
            {D.today}
          </h2>
          {!ready ? (
            <div className="mt-3 h-6 w-2/3 animate-pulse rounded bg-white/70" />
          ) : now ? (
            <>
              <p className="mt-2 text-lg font-bold text-ink">{now.text}</p>
              <p className="mt-1 text-sm text-gray-600">{dueLabel(now)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={ROUTES.tasks} className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
                  {D.openChecklist}
                </Link>
                <button type="button" onClick={() => ask(now)} className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand hover:bg-surface">
                  {D.ask}
                </button>
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-gray-600">{N.noUpcoming}</p>
          )}
        </section>

        {/* 다가오는 일 */}
        <section aria-labelledby="home-upcoming">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="home-upcoming" className="text-base font-bold text-ink">
              {N.upcoming}
            </h2>
            <Link to={ROUTES.tasks} className="text-sm font-semibold text-brand">
              {N.seeAll}
            </Link>
          </div>
          {ready && next.length === 0 && <p className="text-sm text-gray-500">{N.noUpcoming}</p>}
          <ul className="flex flex-col gap-2">
            {next.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3">
                <span className="min-w-0 truncate text-sm font-medium text-ink">{item.short ?? item.text}</span>
                <span className="shrink-0 text-xs font-semibold text-gray-500">{dueLabel(item)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}