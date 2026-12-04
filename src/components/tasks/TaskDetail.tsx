import { useEffect } from 'react'
import { CheckIcon, CloseIcon, ExternalLinkIcon } from '../icons'
import SourceText from '../SourceText'
import { itemLink } from '../../utils/links'
import { percentOf, progressOf, type ProgressMap } from '../../utils/progress'
import { shortDate } from '../../utils/today'
import { messages } from '../../i18n'
import { getDashboardText } from '../../i18n/dashboard'
import { getTasksText } from '../../i18n/tasks'
import type { ChecklistItem, TaskStatus, ViewLang } from '../../types'

interface Props {
  lang: ViewLang
  item: ChecklistItem
  progress: ProgressMap
  onClose: () => void
  onToggleStep: (index: number) => void
  onMove: (status: TaskStatus) => void
  onAsk: () => void
}

const STATUSES: TaskStatus[] = ['todo', 'doing', 'done']

// 할 일 상세: 데스크톱은 오른쪽 패널, 휴대폰은 전체 화면
export default function TaskDetail({ lang, item, progress, onClose, onToggleStep, onMove, onAsk }: Props) {
  const T = getTasksText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups
  const steps = item.steps ?? []
  const p = progressOf(progress, item.id, steps.length)
  const doneSteps = p.steps.filter(Boolean).length
  const nextIndex = p.steps.findIndex((v) => !v)
  const link = itemLink(item)

  // Esc로 닫기
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button type="button" aria-label={D.close} onClick={onClose} className="absolute inset-0 cursor-default bg-ink/40" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
        className="relative flex h-full w-full flex-col bg-white shadow-xl sm:max-w-[460px]"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-6 py-4">
          <p className="text-sm font-semibold text-gray-600">{T.detail.title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={D.close}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-surface hover:text-gray-700"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-md bg-brand-soft px-2 py-0.5 text-brand">{groups[item.category].title}</span>
            <span className="font-bold text-brand">{T.cols[p.status]}</span>
          </div>
          <h2 id="task-detail-title" className="mt-2 text-xl font-bold text-ink">
            {item.short ?? item.text}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {item.dueDate ? `${shortDate(item.dueDate)} · ` : ''}
            {item.short ? item.text : item.due}
          </p>

          {/* 상태 바꾸기: 휴대폰에서는 드래그 대신 여기서 */}
          <fieldset className="mt-5">
            <legend className="mb-2 text-xs font-semibold text-gray-500">{T.detail.status}</legend>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface p-1">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={p.status === s}
                  onClick={() => onMove(s)}
                  className={`h-9 cursor-pointer rounded-lg text-[13px] ${p.status === s ? 'bg-brand font-bold text-white' : 'text-gray-600 hover:bg-white'}`}
                >
                  {T.cols[s]}
                </button>
              ))}
            </div>
          </fieldset>

          {steps.length > 0 ? (
            <>
              <div className="mt-6 flex items-center justify-between text-[13px]">
                <span className="font-semibold text-gray-600">{T.detail.progress}</span>
                <span className="font-bold text-brand">{T.detail.stepsDone(doneSteps, steps.length)}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${percentOf(p)}%` }} />
              </div>

              <ol className="mt-5 flex flex-col gap-1">
                {steps.map((step, i) => {
                  const checked = p.steps[i]
                  const isNext = i === nextIndex
                  return (
                    <li key={i} className={`rounded-xl px-3 py-3 ${isNext ? 'border-[1.5px] border-brand bg-brand-soft/60' : ''}`}>
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          aria-label={T.detail.stepAria(i + 1, step)}
                          onClick={() => onToggleStep(i)}
                          className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] text-xs font-bold ${
                            checked ? 'border-brand bg-brand text-white' : isNext ? 'border-brand bg-white text-brand' : 'border-gray-300 bg-white text-gray-400'
                          }`}
                        >
                          {checked ? <CheckIcon className="h-3.5 w-3.5" /> : i + 1}
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className={`text-[15px] ${checked ? 'text-gray-400 line-through' : 'font-semibold text-ink'}`}>
                            {step}
                            {isNext && <span className="ml-2 text-xs font-bold text-brand">{T.detail.nextLabel}</span>}
                          </p>
                          {isNext && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {link && (
                                <a
                                  href={link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-[13px] font-bold text-white hover:bg-brand-dark"
                                >
                                  {T.detail.go}
                                  <ExternalLinkIcon className="h-4 w-4" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onToggleStep(i)}
                                className="h-10 cursor-pointer rounded-xl border-[1.5px] border-brand bg-white px-4 text-[13px] font-bold text-brand hover:bg-brand-soft"
                              >
                                {T.detail.markStep}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </>
          ) : (
            <p className="mt-6 rounded-xl bg-warn-bg px-4 py-3 text-[13px] leading-relaxed text-warn">{T.detail.noSteps}</p>
          )}

          <div className="mt-6 flex flex-col gap-2 text-xs text-gray-500">
            <SourceText source={item.source} label={D.openOfficial} />
            <p className="text-gray-400">※ {T.detail.aiNote}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onAsk}
            className="h-11 cursor-pointer rounded-xl border-[1.5px] border-brand bg-white px-5 text-sm font-bold text-brand hover:bg-brand-soft"
          >
            {D.ask}
          </button>
          {!steps.length && link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark"
            >
              {T.detail.go}
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </aside>
    </div>
  )
}