import { useState, type DragEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import TaskCard from '../components/tasks/TaskCard'
import TaskDetail from '../components/tasks/TaskDetail'
import PushToggle from '../components/panels/PushToggle'
import { usePlanner } from '../hooks/usePlanner'
import { byDeadline } from '../utils/deadline'
import { progressOf } from '../utils/progress'
import { isVisaTask } from '../utils/taskInfo'
import { messages } from '../i18n'
import { getDashboardText } from '../i18n/dashboard'
import { getTasksText } from '../i18n/tasks'
import type { ChecklistItem, TaskStatus } from '../types'

const STATUSES: TaskStatus[] = ['todo', 'doing', 'done']
type Filter = 'all' | ChecklistItem['category']

// 할 일: 칸반 3열 (할 일 / 진행 중 / 완료) + 카드를 누르면 상세
export default function TasksPage() {
  const { lang, ready, items, progress, moveTask, toggleTaskStep, ask, pushItems, upcoming } = usePlanner()
  const T = getTasksText(lang)
  const D = getDashboardText(lang)
  const groups = messages[lang].checklist.groups

  const [filter, setFilter] = useState<Filter>('all')
  const [mobileCol, setMobileCol] = useState<TaskStatus>('todo') // 휴대폰: 한 번에 한 열만
  const [dragOver, setDragOver] = useState<TaskStatus | null>(null)
  // 상세는 주소(?task=id)로 열어요 → 뒤로 가기로 닫히고, 알림 링크로도 열 수 있어요
  const [params, setParams] = useSearchParams()
  const openId = params.get('task')
  const openItem = items.find((i) => i.id === openId)

  const statusOf = (item: ChecklistItem) => progressOf(progress, item.id, item.steps?.length ?? 0).status
  const shown = filter === 'all' ? items : items.filter((i) => i.category === filter)
  // 열마다: 비자 연장을 맨 위에 고정하고, 나머지는 마감 가까운 순
  const column = (s: TaskStatus) =>
    shown
      .filter((i) => statusOf(i) === s)
      .sort(byDeadline)
      .sort((a, b) => Number(isVisaTask(b)) - Number(isVisaTask(a)))

  const open = (id: string) => setParams({ task: id })
  const close = () => setParams({})

  const onDragStart = (id: string) => (e: DragEvent) => {
    e.dataTransfer.setData('text/plain', id)
    e.dataTransfer.effectAllowed = 'move'
  }
  const onDrop = (s: TaskStatus) => (e: DragEvent) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    if (id) moveTask(id, s)
    setDragOver(null)
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 lg:px-8 lg:py-7">
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'stay', 'academics', 'scholarship'] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`h-9 cursor-pointer rounded-full px-4 text-[13px] ${
                filter === f ? 'bg-brand font-bold text-white' : 'border border-line bg-white text-gray-600 hover:border-brand'
              }`}
            >
              {f === 'all' ? D.all : groups[f].title}
            </button>
          ))}
        </div>

        {ready && <PushToggle lang={lang} items={pushItems} preview={upcoming[0] ?? null} />}

        {/* 휴대폰: 열 전환 탭 */}
        <div role="tablist" className="grid grid-cols-3 gap-1 rounded-xl bg-white p-1 lg:hidden">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={mobileCol === s}
              onClick={() => setMobileCol(s)}
              className={`h-10 cursor-pointer rounded-lg text-[13px] ${mobileCol === s ? 'bg-brand font-bold text-white' : 'text-gray-600'}`}
            >
              {T.cols[s]} {ready && column(s).length}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {STATUSES.map((s) => {
            const list = column(s)
            return (
              <section
                key={s}
                aria-label={T.cols[s]}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragOver(s)
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={onDrop(s)}
                className={`${mobileCol === s ? 'flex' : 'hidden'} min-h-40 flex-col gap-3 rounded-2xl border p-3 lg:flex lg:min-h-[480px] ${
                  dragOver === s ? 'border-brand bg-brand-soft' : s === 'doing' ? 'border-transparent bg-brand-soft/70' : 'border-line bg-white'
                }`}
              >
                <h2 className="hidden items-center gap-2 px-1 pt-1 text-base font-bold text-ink lg:flex">
                  {T.cols[s]}
                  <span className={`rounded-full px-2 text-xs ${s === 'doing' ? 'bg-brand text-white' : 'bg-surface text-gray-500'}`}>{ready ? list.length : ''}</span>
                </h2>

                {!ready && <div className="h-32 animate-pulse rounded-2xl bg-surface" />}
                {ready && list.length === 0 && <p className="px-1 py-6 text-center text-sm text-gray-400">{T.empty[s]}</p>}
                {list.map((item) => (
                  <TaskCard
                    key={item.id}
                    lang={lang}
                    item={item}
                    progress={progress}
                    pinned={isVisaTask(item)}
                    onOpen={() => open(item.id)}
                    onDragStart={onDragStart(item.id)}
                  />
                ))}
              </section>
            )
          })}
        </div>

        <p className="text-xs text-gray-400">
          <span className="hidden lg:inline">{T.footer}</span>
          <span className="lg:hidden">{T.footerMobile}</span>
        </p>
      </div>

      {openItem && (
        <TaskDetail
          lang={lang}
          item={openItem}
          progress={progress}
          onClose={close}
          onToggleStep={(i) => toggleTaskStep(openItem.id, i)}
          onMove={(s) => moveTask(openItem.id, s)}
          onAsk={() => ask(openItem)}
        />
      )}
    </div>
  )
}