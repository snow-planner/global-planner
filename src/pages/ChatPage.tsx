import { Link } from 'react-router-dom'
import ChatPanel, { type HomeCard } from '../components/ChatPanel'
import { usePlanner } from '../hooks/usePlanner'
import { conditionChips } from '../utils/conditions'
import { shortDate } from '../utils/today'
import { messages } from '../i18n'
import { getDashboardText } from '../i18n/dashboard'
import { ROUTES } from '../constants'

// 카드 질문이 너무 길어지지 않게 할 일 문장을 줄여요 (short가 없을 때만)
const CARD_TEXT_MAX = 26
function shortText(text: string) {
  const first = text.split(/[,.]\s/)[0].trim()
  return first.length <= CARD_TEXT_MAX ? first : `${first.slice(0, CARD_TEXT_MAX).trim()}…`
}

// 질문하기: 예전 채팅 첫 화면
export default function ChatPage() {
  const { conditions, lang, upcoming, prefill, handleAction } = usePlanner()
  const L = messages[lang].planner
  const D = getDashboardText(lang)
  const chips = conditionChips(conditions, lang).join(' · ')
  const summary = `${chips} — ${L.ask}`

  // 첫 화면 추천 질문: 아직 안 한 할 일 중 급한 것부터 2개
  const myCards: HomeCard[] = upcoming
    .slice(0, 2)
    .map((i) => ({ cat: i.category, q: D.cardTemplate(i.short ?? shortText(i.text)), mine: true }))

  // 첫 화면 "오늘 할 일": 아직 안 한 급한 항목 하나
  const todayItem = upcoming[0]
  const todaySlot = todayItem && (
    <div className="mt-6 flex w-full items-center gap-4 rounded-xl bg-brand-soft px-5 py-4 text-left short:mt-3 short:py-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-brand">{D.today}</p>
        <p className="mt-1 truncate text-sm font-semibold text-ink">
          {todayItem.text} · {todayItem.dueDate ? shortDate(todayItem.dueDate) : todayItem.due}
        </p>
      </div>
      <Link to={ROUTES.tasks} className="shrink-0 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark">
        {D.openChecklist}
      </Link>
    </div>
  )

  return (
    // 조건이 바뀌면 새 대화로 시작하도록 key를 조건으로 줘요
    <ChatPanel
      key={JSON.stringify(conditions)}
      lang={lang}
      summary={summary}
      chips={chips}
      conditions={conditions}
      onAction={handleAction}
      prefill={prefill}
      todaySlot={todaySlot}
      cards={myCards}
    />
  )
}