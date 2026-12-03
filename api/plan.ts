import type { VercelRequest, VercelResponse } from '@vercel/node'
import { guard } from './_lib/usage.js'

// SNOWCHAT 호출: 제한 시간을 두고, 일시적으로 실패하면 시간이 남을 때 한 번 더 요청해요
const TIME_BUDGET_MS = 55_000 // vercel.json의 maxDuration(60초)보다 조금 짧게
const RETRY_WITHIN_MS = 20_000 // 첫 요청이 이 시간 안에 실패했을 때만 다시 시도

type SnowchatResult = { ok: true; content: string; credits: unknown } | { ok: false; status: number }

async function requestOnce(endpoint: string, apiKey: string, messages: unknown[], timeoutMs: number): Promise<SnowchatResult> {
  try {
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages, stream: false }),
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (!r.ok) return { ok: false, status: r.status }
    const data = await r.json()
    return { ok: true, content: data.choices?.[0]?.message?.content ?? '', credits: data.credits }
  } catch {
    return { ok: false, status: 504 } // 연결 실패 또는 시간 초과
  }
}

// 5xx·연결 실패, 또는 accept가 거절한 답(예: 깨진 JSON)이면 한 번 더 요청해요
async function callSnowchat(
  endpoint: string,
  apiKey: string,
  messages: unknown[],
  accept?: (content: string) => boolean,
): Promise<SnowchatResult> {
  const started = Date.now()
  const first = await requestOnce(endpoint, apiKey, messages, TIME_BUDGET_MS)
  const shouldRetry = first.ok ? accept !== undefined && !accept(first.content) : first.status >= 500
  const elapsed = Date.now() - started
  if (!shouldRetry || elapsed > RETRY_WITHIN_MS) return first
  return requestOnce(endpoint, apiKey, messages, TIME_BUDGET_MS - elapsed)
}

const CATEGORIES = ['stay', 'academics', 'scholarship']
const DATE = /^\d{4}-\d{2}-\d{2}$/
const MAX_STEPS = 6
const MAX_STEP_LENGTH = 120

function isDate(value: unknown): value is string {
  return typeof value === 'string' && DATE.test(value) && !Number.isNaN(Date.parse(value))
}

// 단계: 빈 문장은 빼고, 너무 긴 문장은 자르고, 최대 6개까지
function cleanSteps(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((s): s is string => typeof s === 'string' && s.trim() !== '')
    .map((s) => s.trim().slice(0, MAX_STEP_LENGTH))
    .slice(0, MAX_STEPS)
}

function isSchoolUrl(url: string) {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && (u.hostname === 'sookmyung.ac.kr' || u.hostname.endsWith('.sookmyung.ac.kr'))
  } catch {
    return false
  }
}

// SNOWCHAT 답변에서 JSON 객체만 꺼내서 계획 형태가 맞는지 확인해요
function parsePlan(content: string) {
  const cleaned = content.replace(/```(?:json)?/gi, '')
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start === -1 || end <= start) return null

  let data: Record<string, unknown>
  try {
    data = JSON.parse(cleaned.slice(start, end + 1))
  } catch {
    return null
  }
  if (!data || typeof data !== 'object') return null

  const { mustDos, thisSemester, nextSemester, checklist, needsConfirmation } = data
  if (![mustDos, thisSemester, nextSemester, checklist, needsConfirmation].every(Array.isArray)) return null

  const items = (checklist as Record<string, unknown>[])
    .filter((it) => it && typeof it === 'object' && CATEGORIES.includes(it.category as string))
    .map((it, i) => {
      const { dueDate, startDate, steps, link, short, ...rest } = it
      const due = isDate(dueDate) ? dueDate : undefined
      // 시작일은 마감일보다 늦으면 버려요
      const start = isDate(startDate) && (!due || startDate <= due) ? startDate : undefined
      const cleaned = cleanSteps(steps)
      return {
        ...rest,
        id: typeof it.id === 'string' && it.id ? it.id : `item-${i + 1}`,
        urgent: typeof it.urgent === 'boolean' ? it.urgent : false,
        // 마감일은 YYYY-MM-DD 형식일 때만 남겨요 (알림 계산용)
        ...(due ? { dueDate: due } : {}),
        // 시작일도 YYYY-MM-DD 형식일 때만 남겨요 (캘린더 기간 막대용)
        ...(start ? { startDate: start } : {}),
        // 단계는 문장이 있을 때만 남겨요 (할 일 상세 체크리스트용)
        ...(cleaned.length ? { steps: cleaned } : {}),
        // 짧은 이름은 30자 이하일 때만 남겨요 (추천 질문 카드용)
        ...(typeof short === 'string' && short.trim() && short.trim().length <= 30 ? { short: short.trim() } : {}),
        // 링크는 학교 도메인 https 주소일 때만 남겨요
        ...(typeof link === 'string' && isSchoolUrl(link) ? { link } : {}),
      }
    })

  return { mustDos, thisSemester, nextSemester, checklist: items, needsConfirmation }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { SNOWCHAT_PLAN_ENDPOINT, SNOWCHAT_API_KEY } = process.env
  if (!SNOWCHAT_PLAN_ENDPOINT || !SNOWCHAT_API_KEY) {
    return res.status(500).json({ error: 'Server is not configured' })
  }

  const { conditionsText, language } = req.body ?? {}
  if (typeof conditionsText !== 'string' || !conditionsText.trim() || typeof language !== 'string' || !language.trim()) {
    return res.status(400).json({ error: 'Invalid request' })
  }

  // 하루 사용량 제한 (접근 코드 대신)
  if (!(await guard(req, res, 'plan'))) return

  const content =
    `${conditionsText.slice(0, 2000)}\n\n[Create my semester plan. Write every string value in ${language.slice(0, 30)}, ` +
    'except "source", which must stay in the original Korean exactly as written in the documents. Output only the JSON object.]'

  const result = await callSnowchat(
    SNOWCHAT_PLAN_ENDPOINT,
    SNOWCHAT_API_KEY,
    [{ role: 'user', content }],
    (text) => parsePlan(text) !== null, // JSON이 깨져서 오면 한 번 더 요청
  )
  if (!result.ok) {
    return res.status(result.status).json({ error: `SNOWCHAT error ${result.status}` })
  }

  const plan = parsePlan(result.content)
  if (!plan) {
    return res.status(502).json({ error: 'invalid_json' })
  }

  return res.status(200).json({ plan, credits: result.credits })
}