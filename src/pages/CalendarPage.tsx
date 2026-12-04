import PlanPanel from '../components/panels/PlanPanel'
import { usePlanner } from '../hooks/usePlanner'

// 캘린더: 지금은 기존 학기 계획을 그대로 보여줘요 (다음 단계에서 월 · 주 · 학기 보기로 교체)
export default function CalendarPage() {
  const { lang, plan, source, tab, setTab, updated } = usePlanner()

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
      <PlanPanel lang={lang} plan={plan} source={source} tab={tab} onTab={setTab} updated={updated} />
    </div>
  )
}