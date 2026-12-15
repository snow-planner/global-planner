import { ALLOWED_LINK_HOSTS, SOURCE_LINKS, TASK_LINKS } from '../constants'
import type { ChecklistItem } from '../types'

// 긴 이름부터 비교해야 "졸업"보다 "학적 변동 > 졸업"이 먼저 맞아요
const byLength = (a: { match: string }, b: { match: string }) => b.match.length - a.match.length
const SORTED_SOURCE = [...SOURCE_LINKS].sort(byLength)
const SORTED_TASK = [...TASK_LINKS].sort(byLength)

export function isAllowedUrl(url: string): boolean {
  try {
    const u = new URL(url)
    if (u.protocol !== 'https:') return false
    return ALLOWED_LINK_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`))
  } catch {
    return false
  }
}

function find(list: { match: string; url: string }[], ...texts: (string | undefined)[]): string | null {
  for (const text of texts) {
    if (!text) continue
    const hit = list.find((l) => text.includes(l.match))
    if (hit && isAllowedUrl(hit.url)) return hit.url
  }
  return null
}

// 근거 글자(메뉴 경로)에 맞는 공식 안내 페이지. 없으면 null
export function resolveSourceLink(source?: string): string | null {
  return find(SORTED_SOURCE, source)
}

// 체크리스트 바로가기: ① 항목의 학교 도메인 link ② 실제로 하는 곳(예: Snowboard 강좌) ③ 공식 안내 페이지
export function itemLink(item: ChecklistItem): string | null {
  if (item.link && isAllowedUrl(item.link)) return item.link
  return find(SORTED_TASK, item.ko, item.text) ?? find(SORTED_SOURCE, item.source, item.ko)
}

// 챗봇 답변 끝의 근거 묶음(근거 자료 / 담당 부서 / 기준 시점)을 떼어 근거 상자로 보여줘요
// 근거 줄 뒤에 오는 "최종 확인은 …" 같은 마지막 문장은 본문에 남겨요
const LEAD = /^\s*(?:[-*•]\s*)?(?:\*\*|__)?\s*/
const SOURCE_LABEL = new RegExp(
  LEAD.source + '(근거 자료|근거|출처|Sources?|依据资料|依據資料|来源|來源|Nguồn(?: tài liệu)?|Эх сурвалж(?: материал)?|ကိုးကားချက်|ရင်းမြစ်)\\s*(?:\\*\\*|__)?\\s*[:：]',
  'i',
)
const LABEL_LINE = /^\s*(?:[-*•]\s*)?(?:\*\*|__)?[^:：\n]{1,30}(?:\*\*|__)?\s*[:：]/ // "담당 부서: …" 같은 짧은 항목 줄
const PATH_LINE = /\s>\s/ // "유학생서비스팀 사이트 > 학업 > …" 같은 메뉴 경로
const SEARCH_LAST_LINES = 16 // 근거가 문서별로 여러 묶음이면 더 길어져요

const cleanLine = (line: string) => line.replace(/(\*\*|__)/g, '').replace(/^\s*[-*•]\s*/, '').trim()

export function splitSource(text: string): { body: string; source?: string } {
  const lines = text.replace(/\s+$/, '').split('\n')
  const from = Math.max(1, lines.length - SEARCH_LAST_LINES)
  let start = -1
  for (let i = lines.length - 1; i >= from; i--) {
    if (SOURCE_LABEL.test(lines[i])) {
      start = i
      break
    }
  }
  if (start === -1) return { body: text }

  // 근거 줄 다음으로 이어지는 경로 줄·항목 줄까지 근거 묶음으로 봐요
  let end = start + 1
  while (end < lines.length && lines[end].trim() && (PATH_LINE.test(lines[end]) || LABEL_LINE.test(lines[end]))) end++

  // 근거를 문서별로 여러 묶음 적으면, 바로 위에 붙어 있는 근거 묶음도 같이 가져와요
  for (let i = start - 1; i >= from; i--) {
    const line = lines[i]
    if (SOURCE_LABEL.test(line)) {
      start = i
      continue
    }
    if (!line.trim() || PATH_LINE.test(line) || LABEL_LINE.test(line)) continue
    break
  }

  const source = lines
    .slice(start, end)
    .map(cleanLine)
    .filter((line, i, all) => line && all.indexOf(line) === i) // 같은 줄(담당 부서 등)은 한 번만
    .join('\n')
  const body = [...lines.slice(0, start), ...lines.slice(end)].join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()
  return body ? { body, source } : { body: text }
}
