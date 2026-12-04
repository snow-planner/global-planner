import type { ChecklistItem } from '../../types'

// 카테고리 색 (체류 파랑 · 학업 초록 · 장학 주황) — 막대 · 태그 · 범례가 같이 써요
export const CAT = {
  stay: { bar: 'border-brand bg-brand-soft text-brand', dot: 'bg-brand', tag: 'bg-brand-soft text-brand' },
  academics: { bar: 'border-success bg-success-bg text-success', dot: 'bg-success', tag: 'bg-success-bg text-success' },
  scholarship: { bar: 'border-[#B45309] bg-[#FDF1E3] text-[#B45309]', dot: 'bg-[#B45309]', tag: 'bg-[#FDF1E3] text-[#B45309]' },
} satisfies Record<ChecklistItem['category'], { bar: string; dot: string; tag: string }>