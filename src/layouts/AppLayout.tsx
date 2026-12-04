import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'
import BottomNav from '../components/layout/BottomNav'
import ConditionsModal from '../components/ConditionsModal'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useHtmlLang } from '../hooks/useHtmlLang'
import { getDday } from '../utils/dday'
import { withOfficialDates } from '../utils/officialDates'
import { byDeadline, isOverdue } from '../utils/deadline'
import { isDone, setStatus, toggleStep, type ProgressMap } from '../utils/progress'
import { getPlan, type PlanSource } from '../services/planner'
import type { PushItem } from '../services/push'
import { defaultChecklistDone, defaultConditions, ROUTES, STORAGE_KEYS } from '../constants'
import { getDashboardText } from '../i18n/dashboard'
import { getNavText, type PageKey } from '../i18n/nav'
import type { PlannerContext } from '../hooks/usePlanner'
import type { ChatAction, ChecklistItem, Conditions, Plan, Tab, TaskStatus, ViewLang } from '../types'

const LOADING_CHECKLIST_KEY = 'snow-planner:checklist:loading'

// 주소 → 화면 이름 (상단 제목·메뉴 표시용)
const PAGE_BY_PATH: Record<string, PageKey> = {
  [ROUTES.home]: 'home',
  [ROUTES.calendar]: 'calendar',
  [ROUTES.tasks]: 'tasks',
  [ROUTES.chat]: 'chat',
}

// 메뉴(사이드바·하단 탭)와 상단바는 고정, 가운데 화면만 주소에 따라 바뀌어요
export default function AppLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const page = PAGE_BY_PATH[pathname] ?? 'home'

  const [conditions, setConditions] = useLocalStorage<Conditions>(STORAGE_KEYS.conditions, defaultConditions)
  const [lang, setLang] = useState<ViewLang>(conditions.lang)
  const [tab, setTab] = useState<Tab>('this')
  const [updated, setUpdated] = useState(false)
  const [editing, setEditing] = useState(false)
  const [prefill, setPrefill] = useState<{ id: number; text: string } | null>(null)
  const [askedId, setAskedId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState<{ key: string; plan: Plan; source: PlanSource; checklistKey: string } | null>(null)
  const planKey = JSON.stringify({ conditions, lang })

  useHtmlLang(lang)
  
  // 질문하기를 떠날 때 채워 둔 질문을 비워요 (메뉴로 다시 들어왔을 때 또 채워지지 않게)
  const [prevPage, setPrevPage] = useState(page)
  if (page !== prevPage) {
    setPrevPage(page)
    if (prevPage === 'chat') setPrefill(null)
  }

  useEffect(() => {
    let alive = true
    getPlan(conditions, lang).then((r) => {
      if (alive) setLoaded({ key: planKey, plan: r.plan, source: r.source, checklistKey: r.checklistKey })
    })
    return () => {
      alive = false
    }
  }, [conditions, lang, planKey])

  // 지금 조건·언어로 받은 계획만 보여주고, 아직 안 왔으면 null → 로딩 표시
  const ready = loaded?.key === planKey
  const plan = ready ? loaded.plan : null
  const source = ready ? loaded.source : null
  // 진행 상태는 계획별 키로 저장해요
  const [progress, setProgress] = useLocalStorage<ProgressMap>(ready ? loaded.checklistKey : LOADING_CHECKLIST_KEY, defaultChecklistDone)

  const items = withOfficialDates(plan?.checklist ?? [], conditions, lang)
  const done: Record<string, boolean> = Object.fromEntries(items.map((i) => [i.id, isDone(progress, i.id)]))
  const remaining = items.filter((i) => !done[i.id]).length
  const stepCount = (id: string) => items.find((i) => i.id === id)?.steps?.length ?? 0
  // 체크하면 완료, 다시 누르면 할 일로
  const toggle = (id: string) => setProgress((prev) => setStatus(prev, id, isDone(prev, id) ? 'todo' : 'done', stepCount(id)))
  const moveTask = (id: string, status: TaskStatus) => setProgress((prev) => setStatus(prev, id, status, stepCount(id)))
  const toggleTaskStep = (id: string, index: number) => setProgress((prev) => toggleStep(prev, id, index, stepCount(id)))
  const upcoming = items.filter((i) => !done[i.id] && !isOverdue(i)).sort(byDeadline)

  const D = getDashboardText(lang)
  const N = getNavText(lang)
  const dday = conditions.visa === 'd2' && conditions.visaExpiry ? getDday(conditions.visaExpiry) : null

  // 마감 알림 대상: 마감일(YYYY-MM-DD)이 있는 할 일 + 입력한 D-2 체류만료일
  const pushItems: PushItem[] = items
    .filter((i) => i.dueDate)
    .map((i) => ({ id: i.id, title: i.text, dueDate: i.dueDate as string, done: !!done[i.id] }))
  // 할 일에 비자 연장이 이미 만료일로 들어가 있으면 알림이 두 번 가지 않게 해요
  if (conditions.visa === 'd2' && conditions.visaExpiry && !pushItems.some((p) => p.dueDate === conditions.visaExpiry)) {
    pushItems.push({ id: 'visa-expiry', title: D.push.visaItem, dueDate: conditions.visaExpiry, done: false })
  }

  const handleAction = (action?: ChatAction) => {
    if (!action) return
    if (action.type === 'setTab') {
      setTab(action.tab)
      navigate(ROUTES.calendar) // 계획이 바뀌었으니 캘린더로 이동해서 보여줘요
    }
    if (action.type === 'setLang') setLang(action.lang)
    setUpdated(true)
  }

  // 할 일에서 [물어보기] → 질문하기 화면으로 이동하고 입력창에 질문을 채워요
  const ask = (item: ChecklistItem) => {
    setPrefill((prev) => ({ id: (prev?.id ?? 0) + 1, text: D.askTemplate(item.text) }))
    setAskedId(item.id)
    navigate(ROUTES.chat)
  }

  // 홈 질문 상자 → 질문하기 화면 입력창에 그대로 채워요
  const askText = (text: string) => {
    setPrefill((prev) => ({ id: (prev?.id ?? 0) + 1, text }))
    navigate(ROUTES.chat)
  }

  const saveConditions = (next: Conditions) => {
    setConditions(next)
    setLang(next.lang)
    setTab('this')
    setUpdated(false)
    setAskedId(null)
    setEditing(false)
  }

  const context: PlannerContext = {
    conditions,
    lang,
    plan,
    source,
    ready,
    items,
    progress,
    setProgress,
    done,
    toggle,
    moveTask,
    toggleTaskStep,
    upcoming,
    pushItems,
    tab,
    setTab,
    updated,
    prefill,
    askedId,
    ask,
    askText,
    handleAction,
  }

  return (
    <div className="fixed inset-0 flex overflow-hidden">
      <Sidebar conditions={conditions} lang={lang} editing={editing} remaining={remaining} onEditConditions={() => setEditing(true)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar lang={lang} onLangChange={setLang} dday={dday} title={N.pages[page].title} sub={N.pages[page].sub} />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Outlet context={context} />
        </main>

        <BottomNav lang={lang} editing={editing} remaining={remaining} onEditConditions={() => setEditing(true)} />
      </div>

      {editing && <ConditionsModal initial={conditions} onCancel={() => setEditing(false)} onSave={saveConditions} />}
    </div>
  )
}