import { usePlanner } from '../hooks/usePlanner'
import VisaCountdown from '../components/home/VisaCountdown'
import NowCard from '../components/home/NowCard'
import AskBox from '../components/home/AskBox'
import UpcomingSchedule from '../components/home/UpcomingSchedule'
import QuickLinks from '../components/home/QuickLinks'
import { getDday } from '../utils/dday'
import { upcomingEvents } from '../utils/schedule'
import { todayDate } from '../utils/today'
import { LOCALES } from '../i18n'
import { getHomeText } from '../i18n/home'
import { dateFormat } from '../i18n/dateFormat'

// 홈: 비자 카운트다운 → 지금 할 일 → 다가오는 일정 → 자주 가는 곳
export default function HomePage() {
  const { conditions, lang, ready, items, done, upcoming, progress, ask, askText } = usePlanner()
  const H = getHomeText(lang)

  const visaExpiry = conditions.visa === 'd2' && conditions.visaExpiry ? conditions.visaExpiry : undefined
  const dday = visaExpiry ? getDday(visaExpiry) : null
  const events = upcomingEvents(items, done, visaExpiry)
  const left = items.filter((i) => !done[i.id]).length
  const today = dateFormat(LOCALES[lang], { month: 'long', day: 'numeric', weekday: 'short' }).format(todayDate())

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 lg:gap-6 lg:px-8 lg:py-7">
        <div>
          <h2 className="text-2xl font-bold text-ink lg:text-[26px]">{H.greeting}</h2>
          <p className="mt-1.5 text-sm text-gray-500">
            {H.basis(today)} · {ready ? (left > 0 ? H.remaining(left) : H.allClear) : '…'}
          </p>
        </div>

        {dday && <VisaCountdown lang={lang} dday={dday} />}

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6">
          <div className="flex min-w-0 flex-col gap-4">
            <NowCard lang={lang} ready={ready} item={upcoming[0]} progress={progress} onAsk={ask} />
            <AskBox lang={lang} onAsk={askText} />
          </div>
          <UpcomingSchedule lang={lang} ready={ready} events={events} />
        </div>

        <QuickLinks lang={lang} />
      </div>
    </div>
  )
}