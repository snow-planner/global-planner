import type { ChatMessage, ChatReply, ChecklistItem, Conditions, Plan, ViewLang } from '../types'
import { mockChecklist, mockPlanFor } from '../mock/plan'
import { mockReply } from '../mock/mockChat'
import { CHAT_HISTORY_LIMIT, ENTRY_CUTOFF } from '../constants'
import { messages } from '../i18n'
import { monthName } from '../i18n/format'
import { demoToday, todayString } from '../utils/today'

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const LANG_NAMES: Record<Conditions['lang'], string> = {
  en: 'English', ko: 'Korean', zh: 'Chinese', vi: 'Vietnamese', my: 'Burmese', mn: 'Mongolian',
}

function conditionsText(c: Conditions) {
  const cutoff = `${monthName(ENTRY_CUTOFF, 'en-US')} ${ENTRY_CUTOFF.year}`
  const status = { ug: 'Undergraduate', grad: 'Graduate', exchange: 'Exchange student', lang: 'Korean language program' }[c.status]
  const visa = { d2: 'D-2', other: 'Other', none: 'Prefer not to say' }[c.visa]
  return [
    '[My conditions]',
    `- Today: ${todayString()}`,
    `- Student type: ${status}`,
    `- Year: ${c.year}`,
    ...(c.major.trim() ? [`- Major: ${c.major.trim()}`] : []),
    `- Visa type: ${visa}`,
    ...(c.visa === 'd2' && c.visaExpiry ? [`- Visa expiry date: ${c.visaExpiry}`] : []),
    `- Korean level: ${c.topik === '0' ? 'No TOPIK' : `TOPIK ${c.topik}`}`,
    `- Entry: ${c.entry === 'after' ? `From ${cutoff} onward` : `Before ${cutoff}`}`,
    `- Course track: ${c.track === 'korean' ? 'Korean track' : 'English track'}`,
    `- Preferred language: ${LANG_NAMES[c.lang]} (use only if my question's language is unclear)`,
    'Use these conditions. Do not ask me for them again.',
  ].join('\n')
}

export function getAccessCode() {
  try {
    return localStorage.getItem('snow-planner:code') ?? ''
  } catch {
    return ''
  }
}

function detectLang(text: string): string | null {
  if (/[\uac00-\ud7a3]/.test(text)) return 'Korean'
  if (/[\u4e00-\u9fff]/.test(text)) return 'Chinese'
  if (/[\u1000-\u109f]/.test(text)) return 'Burmese'
  if (/[\u0400-\u04ff]/.test(text)) return 'Mongolian'
  if (/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text)) return 'Vietnamese'
  // Option letters (A/B/C/D) and fixed terms (TOPIK, GPA, D-2 …) don't tell us the language.
  const words = text
    .replace(/\b(?:TOPIK|GPA|PBT|IBT|P\/F|D-\d+)\b/gi, ' ')
    .replace(/\b[a-z]\b/gi, ' ')
  if (/[a-z]{2,}/i.test(words)) return 'English'
  return null
}

function replyLanguage(history: ChatMessage[], conditions: Conditions) {
  const userTexts = history.filter((m) => m.role === 'user' && !m.local).map((m) => m.text)
  for (let i = userTexts.length - 1; i >= 0; i--) {
    const found = detectLang(userTexts[i])
    if (found) return found
  }
  return LANG_NAMES[conditions.lang]
}

export type PlanSource = 'live' | 'cache' | 'fallback'

const PLAN_CACHE_PREFIX = 'snow-planner:plan:'
const PLAN_LATEST_KEY = 'snow-planner:plan:latest'
const CHECKLIST_PREFIX = 'snow-planner:checklist:'
// 목업·대체 계획의 체크는 실제 계획과 섞이지 않게 따로 저장해요
const SAMPLE_CACHE_KEY = 'sample'
export const SAMPLE_CHECKLIST_KEY = CHECKLIST_PREFIX + SAMPLE_CACHE_KEY

interface LatestPlan {
  cacheKey: string
  plan: Plan
}

function readLatest(): LatestPlan | null {
  try {
    const raw = localStorage.getItem(PLAN_LATEST_KEY)
    const data = raw ? JSON.parse(raw) : null
    return typeof data?.cacheKey === 'string' && Array.isArray(data?.plan?.checklist) ? data : null
  } catch {
    return null
  }
}

function writeLatest(cacheKey: string, plan: Plan) {
  try {
    localStorage.setItem(PLAN_LATEST_KEY, JSON.stringify({ cacheKey, plan } satisfies LatestPlan))
  } catch {
    // 저장 공간이 없거나 막혀 있어도 화면은 그대로 보여 줘요
  }
}

// 저장된 계획을 모두 지워요. 프롬프트·지식자료를 바꾼 뒤 주소에 ?replan 을 붙여 열면 새로 만들어요
// (체크리스트 완료 표시는 그대로 둬요)
export function clearPlanCache() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PLAN_CACHE_PREFIX))
      .forEach((k) => localStorage.removeItem(k))
  } catch {
    // 저장소를 못 쓰면 지울 것도 없어요
  }
}

function readPlan(key: string): Plan | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Plan) : null
  } catch {
    return null
  }
}

function writePlan(key: string, plan: Plan) {
  try {
    localStorage.setItem(key, JSON.stringify(plan))
  } catch {
    // 저장 공간이 없거나 막혀 있어도 화면은 그대로 보여 줘요
  }
}

type PlanResult = { plan: Plan; source: PlanSource; checklistKey: string }

// 같은 조건·언어로 이미 요청 중이면 그 요청을 같이 기다려요 (플래너·체크리스트가 동시에 불러도 API는 한 번만 호출)
const inflight = new Map<string, Promise<PlanResult>>()

export async function getPlan(conditions: Conditions, lang: ViewLang): Promise<PlanResult> {
  if (USE_MOCK) {
    await wait(500)
    return { plan: mockPlanFor(lang), source: 'live', checklistKey: SAMPLE_CHECKLIST_KEY } // 목업 모드에서는 "예시 데이터" 배지를 띄우지 않아요
  }

  const language = LANG_NAMES[lang]
  // 시연 기준일을 쓰면 그 날짜로 만든 계획을 따로 저장해요 (실제 날짜 계획과 섞이지 않게)
  const demo = demoToday()
  const cacheKey = PLAN_CACHE_PREFIX + JSON.stringify(demo ? { conditions, language, demo } : { conditions, language })

  const cached = readPlan(cacheKey)
  if (cached) {
    writeLatest(cacheKey, cached)
    return { plan: cached, source: 'cache', checklistKey: CHECKLIST_PREFIX + cacheKey }
  }

  const pending = inflight.get(cacheKey)
  if (pending) return pending

  const request = requestPlan(conditions, lang, cacheKey).finally(() => inflight.delete(cacheKey))
  inflight.set(cacheKey, request)
  return request
}

async function requestPlan(conditions: Conditions, lang: ViewLang, cacheKey: string): Promise<PlanResult> {
  const language = LANG_NAMES[lang]
  try {
    const res = await fetch('/api/plan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-demo-code': getAccessCode(),
      },
      body: JSON.stringify({ conditionsText: conditionsText(conditions), language }),
    })
    if (!res.ok) throw new Error(String(res.status))

    const data = await res.json()
    const plan = data.plan as Plan
    writePlan(cacheKey, plan)
    writeLatest(cacheKey, plan)
    return { plan, source: 'live', checklistKey: CHECKLIST_PREFIX + cacheKey }
  } catch {
    // 체크리스트 화면도 같은 예시 데이터를 보여 주도록 latest를 바꿔요
    writeLatest(SAMPLE_CACHE_KEY, mockPlanFor(lang))
    return { plan: mockPlanFor(lang), source: 'fallback', checklistKey: SAMPLE_CHECKLIST_KEY }
  }
}

export async function sendMessage(history: ChatMessage[], lang: ViewLang, conditions: Conditions): Promise<ChatReply> {
  const last = history[history.length - 1]?.text ?? ''

  if (USE_MOCK) {
    await wait(600)
    return mockReply(last, lang)
  }

  // 서버는 최대 30개까지만 받아서 최근 20개만 보내요 (맨 앞은 사용자 질문이 되게 맞춤)
  let real = history.filter((m) => !m.local).map((m) => ({ ...m })).slice(-CHAT_HISTORY_LIMIT)
  while (real.length > 0 && real[0].role !== 'user') real = real.slice(1)
  if (real.length > 0) {
    real[0].text = `${conditionsText(conditions)}\n\n${real[0].text}`

    const lastIdx = real.length - 1
    const replyLang = replyLanguage(history, conditions)
    real[lastIdx].text += `\n\n[Reply in ${replyLang}. Keep official Korean terms in Korean in parentheses.]`
  }

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-demo-code': getAccessCode(),
      },
      body: JSON.stringify({ messages: real }),
    })

    if (res.status === 401) {
      return { text: messages[lang].chat.errorNoCode }
    }
    if (!res.ok) throw new Error(String(res.status))

    const data = await res.json()
    return { text: data.text }
  } catch {
    return { text: messages[lang].chat.errorFailed }
  }
}

export function isMockMode() {
  return USE_MOCK
}

export function getChecklist(): { items: ChecklistItem[]; checklistKey: string } {
  const latest = readLatest()
  return latest
    ? { items: latest.plan.checklist, checklistKey: CHECKLIST_PREFIX + latest.cacheKey }
    : { items: mockChecklist, checklistKey: SAMPLE_CHECKLIST_KEY }
}