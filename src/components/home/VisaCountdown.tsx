import { Link } from 'react-router-dom'
import { ArrowRightIcon, PassportIcon } from '../icons'
import { formatDate, getDday } from '../../utils/dday'
import { messages } from '../../i18n'
import { getHomeText } from '../../i18n/home'
import { ROUTES } from '../../constants'
import type { ViewLang } from '../../types'

interface Props {
  lang: ViewLang
  dday: ReturnType<typeof getDday>
}

const SOON_DAYS = 30 // 이 날 수 이하면 숫자를 빨간색으로 강조

// 홈 맨 위 비자 만료 카운트다운 띠 (피그마 01-home)
export default function VisaCountdown({ lang, dday }: Props) {
  const H = getHomeText(lang)
  const L = messages[lang].planner
  const soon = dday.expired || dday.daysLeft <= SOON_DAYS
  // 만료 전에는 D-남은 날, 만료 후에는 D+지난 날
  const sign = dday.expired ? '+' : '-'
  const digits = String(dday.expired ? dday.daysOver : dday.daysLeft).split('')
  const sub = dday.expired ? L.expiredHelp : dday.windowOpen ? `${L.open} · ${H.visa.rule}` : L.opens(formatDate(dday.opens, lang))

  return (
    <section aria-label={dday.expired ? `${L.expired} D+${dday.daysOver}` : `${H.visa.label} D-${dday.daysLeft}`} className="rounded-2xl bg-brand px-5 py-5 text-white lg:px-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <PassportIcon />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#C9D6F2]">{dday.expired ? L.expired : soon ? H.visa.soon : H.visa.label}</p>
              <p className="text-xl font-bold">{H.visa.expires(formatDate(dday.end, lang))}</p>
            </div>
          </div>
          <p className="mt-3 text-[13px] text-[#A9BCE6]">{sub}</p>
        </div>

        {/* D-day 타일: 화면에는 글자 하나씩, 스크린리더는 위 aria-label로 읽어요 */}
        <div aria-hidden="true" className="flex items-center gap-2 md:gap-3">
          <Tile soon={dday.expired}>D</Tile>
          <span className="px-1 text-3xl font-bold md:text-4xl">{sign}</span>
          {digits.map((d, i) => (
            <Tile key={i} soon={soon}>
              {d}
            </Tile>
          ))}
        </div>

        <Link
          to={ROUTES.tasks}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-bold text-brand hover:bg-brand-soft"
        >
          {H.visa.prepare}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

// 넘김 시계처럼 생긴 숫자 칸: 위 절반 흰색, 아래 절반 연한 파랑, 가운데 선
function Tile({ children, soon }: { children: string; soon: boolean }) {
  return (
    <span
      className={`relative flex h-16 w-12 items-center justify-center overflow-hidden rounded-lg bg-[#EEF2FA] text-4xl font-bold tabular-nums md:h-[84px] md:w-16 md:text-5xl ${
        soon ? 'text-alert' : 'text-brand'
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-1/2 bg-white" />
      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[#C9D6F2]" />
      <span className="relative">{children}</span>
    </span>
  )
}