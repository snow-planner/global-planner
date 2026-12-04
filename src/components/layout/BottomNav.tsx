import { NavLink } from 'react-router-dom'
import { SettingsIcon } from '../icons'
import { NAV_ITEMS } from './navItems'
import { getDashboardText } from '../../i18n/dashboard'
import { getNavText } from '../../i18n/nav'
import type { ViewLang } from '../../types'

interface Props {
  lang: ViewLang
  editing: boolean
  remaining: number
  onEditConditions: () => void
}

// 모바일(1024px 미만)에서 사이드바 대신 쓰는 하단 탭바
export default function BottomNav({ lang, editing, remaining, onEditConditions }: Props) {
  const D = getDashboardText(lang)
  const N = getNavText(lang)
  const tab = 'relative flex min-w-0 cursor-pointer flex-col items-center gap-1 px-1 py-2 text-[11px]'
  const on = 'font-semibold text-brand'
  const off = 'text-gray-500'

  return (
    // 아이폰 홈 화면 앱에서 하단 홈 막대에 가리지 않게 안전 영역만큼 띄워요
    <nav aria-label={D.menu} className="grid shrink-0 grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      {NAV_ITEMS.map((n) => (
        <NavLink key={n.key} to={n.to} className={({ isActive }) => `${tab} ${isActive && !editing ? on : off}`}>
          {n.icon}
          <span className="w-full truncate text-center">{N.nav[n.key]}</span>
          {n.key === 'tasks' && remaining > 0 && (
            <span className="absolute left-1/2 top-1 ml-2 rounded-full bg-brand px-1.5 text-[10px] font-bold leading-4 text-white">{remaining}</span>
          )}
        </NavLink>
      ))}
      <button type="button" onClick={onEditConditions} className={`${tab} ${editing ? on : off}`}>
        <SettingsIcon />
        <span className="w-full truncate text-center">{N.nav.conditions}</span>
      </button>
    </nav>
  )
}