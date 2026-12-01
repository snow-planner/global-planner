import type { VercelRequest, VercelResponse } from '@vercel/node'
import { FieldValue } from 'firebase-admin/firestore'
import { hasAccess } from './_lib/access.js'
import { firebase, SUBSCRIPTIONS, tokenId } from './_lib/firebase.js'
import { PUSH_LANGS } from './_lib/pushText.js'

const MAX_ITEMS = 30
const DATE = /^\d{4}-\d{2}-\d{2}$/

interface Item {
  id: string
  title: string
  dueDate: string
  done: boolean
}

// 마감일이 있는 항목만 받아요. 이름·학번 같은 개인정보는 받지 않아요
function cleanItems(raw: unknown): Item[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_ITEMS) return null
  return raw
    .filter((it) => it && typeof it === 'object')
    .map((it) => it as Record<string, unknown>)
    .filter((it) => typeof it.id === 'string' && typeof it.title === 'string' && typeof it.dueDate === 'string' && DATE.test(it.dueDate))
    .map((it) => ({
      id: (it.id as string).slice(0, 40),
      title: (it.title as string).slice(0, 200),
      dueDate: it.dueDate as string,
      done: it.done === true,
    }))
}

// 알림 구독 저장(POST)·삭제(DELETE)
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST' && req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (!hasAccess(req)) return res.status(401).json({ error: 'Invalid access code' })

  const fb = firebase()
  if (!fb) return res.status(500).json({ error: 'Push is not configured' })

  const { token, lang, items } = req.body ?? {}
  if (typeof token !== 'string' || token.length < 20 || token.length > 4096) {
    return res.status(400).json({ error: 'Invalid token' })
  }
  const ref = fb.db.collection(SUBSCRIPTIONS).doc(tokenId(token))

  if (req.method === 'DELETE') {
    await ref.delete()
    return res.status(200).json({ ok: true })
  }

  const cleaned = cleanItems(items)
  if (!cleaned || typeof lang !== 'string' || !(PUSH_LANGS as readonly string[]).includes(lang)) {
    return res.status(400).json({ error: 'Invalid request' })
  }

  await ref.set({ token, lang, items: cleaned, updatedAt: FieldValue.serverTimestamp() })
  return res.status(200).json({ ok: true, count: cleaned.length })
}
