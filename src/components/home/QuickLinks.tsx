import { ExternalLinkIcon } from '../icons'
import { getHomeText } from '../../i18n/home'
import { QUICK_LINKS } from '../../constants'
import type { ViewLang } from '../../types'

// 홈 "자주 가는 곳": 학교 공식 페이지 바로가기
export default function QuickLinks({ lang }: { lang: ViewLang }) {
  const H = getHomeText(lang)

  return (
    <section aria-labelledby="home-links">
      <h2 id="home-links" className="mb-3 text-base font-bold text-ink">
        {H.links.title}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {QUICK_LINKS.map((l) => (
          <li key={l.key}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col items-center gap-2 rounded-2xl border border-line bg-white px-3 py-4 text-center hover:border-brand"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <ExternalLinkIcon className="h-4 w-4" />
              </span>
              <span className="text-sm font-bold text-ink">{H.links.items[l.key].name}</span>
              <span className="text-xs text-gray-500">{H.links.items[l.key].sub}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}