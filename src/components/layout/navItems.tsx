import type { ReactNode } from 'react'
import { ChatIcon, ChecklistIcon, HomeIcon, PlanIcon } from '../icons'
import { ROUTES } from '../../constants'
import type { PageKey } from '../../i18n/nav'

// 사이드바·하단 탭이 같이 쓰는 메뉴 목록 (내 조건은 화면이 아니라 모달이라 따로)
export const NAV_ITEMS: { key: PageKey; to: string; icon: ReactNode }[] = [
  { key: 'home', to: ROUTES.home, icon: <HomeIcon /> },
  { key: 'calendar', to: ROUTES.calendar, icon: <PlanIcon /> },
  { key: 'tasks', to: ROUTES.tasks, icon: <ChecklistIcon /> },
  { key: 'chat', to: ROUTES.chat, icon: <ChatIcon /> },
]