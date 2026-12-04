import { Link, NavLink } from 'react-router-dom'
import { SettingsIcon, SnowMark } from '../icons'
import { NAV_ITEMS } from './navItems'
import { messages } from '../../i18n'
import { getDashboardText } from '../../i18n/dashboard'
import { getNavText } from '../../i18n/nav'
import { LANG_OPTIONS, ROUTES } from '../../constants'
import type { Conditions, ViewLang } from '../../types'

interface Props {
  conditions: Conditions
  lang: ViewLang
  editing: boolean
  remaining: number
  onEditConditions: () => void
}

// 진한 배경 = 지금 보고 있는 화면 / 연한 배경 = 열린 모달(내 조건)
const item = 'relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-[10px] px-4 text-[15px] transition-colors'
const styles = {
  active: 'bg-brand font-semibold text-white',
  open: 'bg-brand-soft font-semibold text-brand',
  idle: 'text-gray-700 hover:bg-surface',
}

// 데스크톱(1024px 이상) 왼쪽 메뉴
export default function Sidebar({ conditions: c, lang, editing, remaining, onEditConditions }: Props) {
  const D = getDashboardText(lang)
  const N = getNavText(lang)
  const { common, conditions: T } = messages[lang]

  const rows: [string, string][] = [
    [T.statusLabel, T.status[c.status]],
    [T.visaLabel, T.visa[c.visa]],
    [T.topikLabel, c.topik === '0' ? T.topikNone : common.topik(c.topik)],
    [T.langLabel, LANG_OPTIONS.find((o) => o.value === c.lang)?.label ?? c.lang],
  ]

  return (
    <aside className="hidden w-60 shrink-0 flex-col overflow-y-auto border-r border-line bg-white lg:flex">
      <Link to={ROUTES.home} className="flex items-center gap-3 px-6 pb-6 pt-7 short:pb-4 short:pt-5">
        <SnowMark />
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-xs text-gray-500">{D.brandSub}</span>
          <span className="truncate text-[15px] font-bold text-ink">{D.brand}</span>
        </span>
      </Link>

      <p className="px-6 pb-2 text-[11px] font-semibold tracking-wider text-gray-400">{D.menu}</p>
      <nav aria-label={D.menu} className="flex flex-col gap-2 px-4">
        {NAV_ITEMS.map((n) => (
          <NavLink key={n.key} to={n.to} className={({ isActive }) => `${item} ${isActive ? styles.active : styles.idle}`}>
            {({ isActive }) => (
              <>
                {n.icon}
                {N.nav[n.key]}
                {n.key === 'tasks' && remaining > 0 && (
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-xs font-bold ${isActive ? 'bg-white text-brand' : 'bg-brand-soft text-brand'}`}>{remaining}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
        <button type="button" onClick={onEditConditions} className={`${item} ${editing ? styles.open : styles.idle}`}>
          <SettingsIcon />
          {N.nav.conditions}
        </button>
      </nav>

      <div className="mx-6 my-6 h-px bg-line short:my-4" />

      <p className="px-6 pb-2 text-[11px] font-semibold tracking-wider text-gray-400">{D.myConditions}</p>
      <div className="mx-4 flex flex-col gap-2.5 rounded-xl bg-brand-soft p-4">
        {rows.map(([k, v]) => (
          <p key={k} className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="shrink-0 text-gray-500">{k}</span>
            <span className="min-w-0 truncate font-semibold text-ink">{v}</span>
          </p>
        ))}
        <button type="button" onClick={onEditConditions} className="mt-1 cursor-pointer self-start text-xs font-semibold text-brand">
          {D.editConditions}
        </button>
      </div>

      <p className="mt-auto px-6 pb-6 pt-4 text-[11px] leading-relaxed text-gray-400 short:hidden">{D.footer}</p>
    </aside>
  )
}