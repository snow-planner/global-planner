import { useOutletContext } from 'react-router-dom'
import type { ProgressMap } from '../utils/progress'
import type { PlanSource } from '../services/planner'
import type { PushItem } from '../services/push'
import type { ChatAction, ChecklistItem, Conditions, Plan, Tab, TaskStatus, ViewLang } from '../types'

// 각 화면(홈·캘린더·할 일·질문하기)이 같이 쓰는 값
export interface PlannerContext {
  conditions: Conditions
  lang: ViewLang
  plan: Plan | null
  source: PlanSource | null
  ready: boolean
  items: ChecklistItem[] // 공식 일정표로 날짜를 채운 할 일
  progress: ProgressMap
  setProgress: (next: ProgressMap | ((prev: ProgressMap) => ProgressMap)) => void
  done: Record<string, boolean>
  toggle: (id: string) => void
  moveTask: (id: string, status: TaskStatus) => void // 칸반에서 옮기기
  toggleTaskStep: (id: string, index: number) => void // 상세에서 단계 체크
  upcoming: ChecklistItem[] // 아직 안 한 할 일, 마감 가까운 순
  pushItems: PushItem[]
  tab: Tab
  setTab: (tab: Tab) => void
  updated: boolean
  prefill: { id: number; text: string } | null
  askedId: string | null
  ask: (item: ChecklistItem) => void
  askText: (text: string) => void // 직접 쓴 질문을 질문하기 입력창에 채워요
  handleAction: (action?: ChatAction) => void
}

// AppLayout 안의 화면에서 같이 쓰는 값을 꺼내요
export function usePlanner() {
  return useOutletContext<PlannerContext>()
}