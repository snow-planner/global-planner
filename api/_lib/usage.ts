import type { VercelRequest, VercelResponse } from '@vercel/node'
import { FieldValue } from 'firebase-admin/firestore'
import { createHash } from 'node:crypto'
import { firebase } from './firebase.js'

// 접근 코드 없이 공개하는 대신, 하루 사용량을 제한해 크레딧이 한 번에 소진되지 않게 해요
// - 같은 기기(IP 해시)당 하루 한도, 서비스 전체 하루 한도
// - IP 원문은 저장하지 않고 해시만 저장해요
export type UsageKind = 'plan' | 'chat' | 'subscribe' | 'notifyTest'

const LIMITS: Record<UsageKind, { perClient: number; total: number }> = {
  plan: { perClient: 10, total: 200 }, // 계획 생성 1회 약 7.6 크레딧
  chat: { perClient: 60, total: 600 }, // 질문 1회 약 3.2 크레딧
  subscribe: { perClient: 30, total: 3000 },
  notifyTest: { perClient: 10, total: 500 },
}

const USAGE = 'usage'

function kstDate() {
  return new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10)
}

function clientId(req: VercelRequest) {
  const forwarded = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim()
  const ip = forwarded || String(req.headers['x-real-ip'] ?? '') || 'unknown'
  const salt = process.env.USAGE_SALT ?? process.env.CRON_SECRET ?? 'snow-planner'
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32)
}

// 브라우저에서 온 요청이면 같은 사이트에서 보낸 것만 받아요
function sameOrigin(req: VercelRequest) {
  const origin = req.headers.origin
  if (!origin) return true
  try {
    return new URL(origin).host === req.headers.host
  } catch {
    return false
  }
}

async function consume(req: VercelRequest, kind: UsageKind): Promise<'ok' | 'client' | 'total'> {
  const fb = firebase()
  if (!fb) return 'ok' // Firebase 설정이 없으면(로컬 개발) 제한하지 않아요
  const totalRef = fb.db.collection(USAGE).doc(kstDate())
  const clientRef = totalRef.collection('clients').doc(clientId(req))
  try {
    return await fb.db.runTransaction(async (tx) => {
      const [total, client] = await Promise.all([tx.get(totalRef), tx.get(clientRef)])
      const limit = LIMITS[kind]
      if (((total.get(kind) as number | undefined) ?? 0) >= limit.total) return 'total'
      if (((client.get(kind) as number | undefined) ?? 0) >= limit.perClient) return 'client'
      tx.set(totalRef, { [kind]: FieldValue.increment(1) }, { merge: true })
      tx.set(clientRef, { [kind]: FieldValue.increment(1) }, { merge: true })
      return 'ok'
    })
  } catch {
    return 'ok' // 사용량 기록이 실패해도 서비스는 막지 않아요
  }
}

// 통과하면 true, 막았으면 응답을 보내고 false
export async function guard(req: VercelRequest, res: VercelResponse, kind: UsageKind) {
  if (!sameOrigin(req)) {
    res.status(403).json({ error: 'Forbidden' })
    return false
  }
  const result = await consume(req, kind)
  if (result !== 'ok') {
    res.status(429).json({ error: 'rate_limited', reason: result })
    return false
  }
  return true
}
