import { ExternalLinkIcon } from '../icons'
import SourceText from '../SourceText'
import { itemLink } from '../../utils/links'
import { percentOf, progressOf, type ProgressMap } from '../../utils/progress'
import { daysUntil, shortDate } from '../../utils/today'
import { messages } from '../../i18n'
import { getDashboardText } from '../../i18n/dashboard'
import { getHomeText } from '../../i18n/home'
import type { ChecklistItem, ViewLang } from '../../types'

// 필수교육은 안 하면 장학금에서 제외돼서 경고를 같이 보여줘요
const REQUIRED_EDU = /필수\s?교육|생활\s?법령|성폭력\s?예방/

interface Props {
  lang: ViewLang
  ready: boolean
  item?: ChecklistItem
  progress: ProgressMap
  onAsk: (item: ChecklistItem) => void
}

// 홈 "지금 할 일": 아직 안 한 할 일 중 마감이 가장 가까운 1개
export default function NowCard({ lang, ready, item, progress, onAsk }: Props) {
  const H = getHomeText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups

  if (!ready) {
    return (
      <section className="rounded-2xl border-2 border-brand/20 bg-white p-6">
        <div className="h-4 w-24 animate-pulse rounded bg-surface" />
        <div className="mt-4 h-7 w-2/3 animate-pulse rounded bg-surface" />
        <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-surface" />
      </section>
    )
  }

  if (!item) {
    return (
      <section className="rounded-2xl border-2 border-brand/20 bg-white p-6">
        <p className="text-sm font-bold text-brand">{H.now}</p>
        <p className="mt-3 text-gray-600">{H.noNow}</p>
      </section>
    )
  }

  const n = item.dueDate ? daysUntil(item.dueDate) : null
  const badge = n === null ? null : n === 0 ? D.due.today : D.due.inDays(n)
  const steps = item.steps ?? []
  const p = progressOf(progress, item.id, steps.length)
  const doneSteps = p.steps.filter(Boolean).length
  const nextStep = steps[p.steps.findIndex((v) => !v)]
  const link = itemLink(item)

  return (
    <section aria-labelledby="now-title" className="rounded-2xl border-[1.5px] border-brand bg-white p-5 lg:p-6">
      <div className="flex items-center gap-2">
        <p className="text-sm font-bold text-brand">{H.now}</p>
        <span className="rounded-md bg-[#FDF1E3] px-2 py-0.5 text-xs text-[#B45309]">{groups[item.category].title}</span>
        {badge && <span className="ml-auto rounded-full bg-alert-soft px-3 py-1 text-xs font-bold text-alert">{badge}</span>}
      </div>

      <h2 id="now-title" className="mt-3 text-xl font-bold text-ink lg:text-2xl">
        {item.short ?? item.text}
      </h2>
      <p className="mt-1.5 text-sm text-gray-600">
        {item.dueDate ? `${shortDate(item.dueDate)} · ` : ''}
        {item.short ? item.text : item.due}
      </p>

      {REQUIRED_EDU.test(`${item.ko} ${item.text}`) && (
        <p className="mt-3 inline-block rounded-lg bg-alert-soft px-3 py-1.5 text-[13px] font-bold text-alert">{H.eduWarning}</p>
      )}

      {steps.length > 0 && (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div
            role="progressbar"
            aria-valuenow={percentOf(p)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={H.steps(doneSteps, steps.length)}
            className="h-1.5 w-full overflow-hidden rounded-full bg-line sm:flex-1"
          >
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${percentOf(p)}%` }} />
          </div>
          <p className="shrink-0 text-xs text-gray-500">
            {H.steps(doneSteps, steps.length)}
            {nextStep && ` · ${nextStep}`}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            {H.go}
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        )}
        <button
          type="button"
          onClick={() => onAsk(item)}
          className="h-11 cursor-pointer rounded-xl border-[1.5px] border-brand bg-white px-5 text-sm font-bold text-brand hover:bg-brand-soft"
        >
          {D.ask}
        </button>
        <SourceText source={item.source} label={D.openOfficial} className="w-full text-xs text-gray-500 sm:ml-auto sm:w-auto" />
      </div>
    </section>
  )
}