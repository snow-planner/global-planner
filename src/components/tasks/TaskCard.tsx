import type { DragEvent } from 'react'
import { ArrowRightIcon, PinIcon } from '../icons'
import { dueBadge } from '../../utils/taskInfo'
import { percentOf, type ProgressMap, progressOf } from '../../utils/progress'
import { shortDate } from '../../utils/today'
import { messages } from '../../i18n'
import { getDashboardText } from '../../i18n/dashboard'
import { getTasksText } from '../../i18n/tasks'
import type { ChecklistItem, ViewLang } from '../../types'

interface Props {
  lang: ViewLang
  item: ChecklistItem
  progress: ProgressMap
  pinned: boolean // 비자 연장: 빨간 띠로 고정
  onOpen: () => void
  onDragStart: (e: DragEvent) => void
}

// 카테고리 태그 색 (피그마: 체류 파랑 · 학업 초록 · 장학 주황)
const TAG = {
  stay: 'bg-brand-soft text-brand',
  academics: 'bg-success-bg text-success',
  scholarship: 'bg-[#FDF1E3] text-[#B45309]',
} as const

export default function TaskCard({ lang, item, progress, pinned, onOpen, onDragStart }: Props) {
  const T = getTasksText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups
  const steps = item.steps ?? []
  const p = progressOf(progress, item.id, steps.length)
  const done = p.status === 'done'
  const doneSteps = p.steps.filter(Boolean).length
  const nextStep = steps[p.steps.findIndex((v) => !v)]
  const badge = dueBadge(item, D.due)

  return (
    <article
      draggable
      onDragStart={onDragStart}
      className={`overflow-hidden rounded-2xl border bg-white ${
        pinned && !done ? 'border-[1.5px] border-alert' : done ? 'border-line opacity-60' : 'border-line hover:border-brand'
      } lg:cursor-grab lg:active:cursor-grabbing`}
    >
      {pinned && !done && (
        <p className="flex items-center gap-1.5 bg-alert px-4 py-1.5 text-xs font-bold text-white">
          <PinIcon className="h-3.5 w-3.5" />
          {T.pinned}
        </p>
      )}

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-md px-2 py-0.5 text-xs ${TAG[item.category]}`}>{groups[item.category].title}</span>
          <span className={`text-xs font-bold ${done ? 'text-gray-400' : badge.urgent ? 'text-alert' : 'text-gray-500'}`}>
            {done ? T.doneLabel : (badge.text ?? T.noDate)}
          </span>
        </div>

        <h3 className={`mt-2.5 text-[15px] font-bold leading-snug ${done ? 'text-gray-500 line-through' : 'text-ink'}`}>{item.short ?? item.text}</h3>
        <p className="mt-1 text-xs text-gray-500">
          {item.dueDate ? `${shortDate(item.dueDate)} · ` : ''}
          {item.short ? item.text : item.due}
        </p>

        {!done && steps.length > 0 && (
          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
              <div className={`h-full rounded-full ${pinned ? 'bg-alert' : 'bg-brand'}`} style={{ width: `${percentOf(p)}%` }} />
            </div>
            <span className="shrink-0 text-xs text-gray-500">{T.stepsDone(doneSteps, steps.length)}</span>
          </div>
        )}

        {!done && (
          <button
            type="button"
            onClick={onOpen}
            className={`mt-3 flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-left text-[13px] font-bold ${
              pinned ? 'bg-alert-soft text-alert hover:bg-red-100' : 'bg-brand-soft text-brand hover:bg-[#dbe4f7]'
            }`}
          >
            <span className="min-w-0">{nextStep ? T.next(nextStep) : T.open}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </button>
        )}
        {done && (
          <button type="button" onClick={onOpen} className="mt-2 cursor-pointer text-xs font-semibold text-gray-500 underline underline-offset-2">
            {T.open}
          </button>
        )}
      </div>
    </article>
  )
}