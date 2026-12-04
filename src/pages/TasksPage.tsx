import ChecklistPanel from '../components/panels/ChecklistPanel'
import { usePlanner } from '../hooks/usePlanner'

// 할 일: 지금은 기존 체크리스트를 그대로 보여줘요 (다음 단계에서 칸반 + 상세로 교체)
export default function TasksPage() {
  const { lang, ready, items, done, toggle, askedId, ask, pushItems, upcoming } = usePlanner()

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
      <ChecklistPanel lang={lang} ready={ready} items={items} done={done} onToggle={toggle} askedId={askedId} onAsk={ask} pushItems={pushItems} previewItem={upcoming[0] ?? null} />
    </div>
  )
}