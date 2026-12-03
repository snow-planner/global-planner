import type { TaskProgress, TaskStatus } from '../types'

// 할 일 진행 상태 (브라우저에만 저장)
// 예전에는 체크 여부(true/false)만 저장했어서, 그 값도 읽을 수 있게 해요
export type ProgressMap = Record<string, TaskProgress | boolean>

const EMPTY: TaskProgress = { status: 'todo', steps: [] }

// 저장된 값 → 단계 수에 맞춘 진행 상태
export function progressOf(map: ProgressMap, id: string, stepCount: number): TaskProgress {
  const raw = map[id]
  if (raw === true) return { status: 'done', steps: Array(stepCount).fill(true) }
  if (!raw) return { ...EMPTY, steps: Array(stepCount).fill(false) }
  const steps = Array.from({ length: stepCount }, (_, i) => raw.steps?.[i] === true)
  return { status: raw.status, steps }
}

export function isDone(map: ProgressMap, id: string) {
  const raw = map[id]
  return raw === true || (typeof raw === 'object' && raw.status === 'done')
}

// 진행률 0~100 (단계가 없으면 완료 여부로)
export function percentOf(p: TaskProgress) {
  if (p.steps.length === 0) return p.status === 'done' ? 100 : 0
  return Math.round((p.steps.filter(Boolean).length / p.steps.length) * 100)
}

// 상태를 직접 바꿀 때 (칸반에서 옮기기, 완료 체크)
export function setStatus(map: ProgressMap, id: string, status: TaskStatus, stepCount: number): ProgressMap {
  const prev = progressOf(map, id, stepCount)
  let steps = prev.steps
  if (status === 'done') steps = steps.map(() => true) // 완료 → 모든 단계 체크
  if (status === 'todo') steps = steps.map(() => false) // 할 일로 되돌리면 단계도 초기화
  if (status === 'doing' && steps.length > 0 && steps.every(Boolean)) {
    steps = steps.map((v, i) => (i === steps.length - 1 ? false : v)) // 완료에서 되돌리면 마지막 단계만 해제
  }
  return { ...map, [id]: { status, steps } }
}

// 단계를 체크하면 상태가 자동으로 바뀌어요: 하나라도 체크 → 진행 중, 전부 체크 → 완료, 전부 해제 → 할 일
export function toggleStep(map: ProgressMap, id: string, index: number, stepCount: number): ProgressMap {
  const prev = progressOf(map, id, stepCount)
  const steps = prev.steps.map((v, i) => (i === index ? !v : v))
  const checked = steps.filter(Boolean).length
  const status: TaskStatus = checked === 0 ? 'todo' : checked === steps.length ? 'done' : 'doing'
  return { ...map, [id]: { status, steps } }
}