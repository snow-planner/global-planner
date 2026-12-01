import type { VercelRequest, VercelResponse } from '@vercel/node'
import { firebase, isDeadToken, SUBSCRIPTIONS } from './_lib/firebase.js'
import { pushText } from './_lib/pushText.js'

const REMIND_DAYS = [7, 1] // 마감 7일 전, 1일 전
const DAY_MS = 86_400_000

// 한국 시간 기준 오늘 날짜(YYYY-MM-DD)
function todayKst() {
  return new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10)
}

function daysUntil(dueDate: string, today: string) {
  return Math.round((Date.parse(`${dueDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / DAY_MS)
}

interface Sub {
  token: string
  lang: string
  items: { id: string; title: string; dueDate: string; done: boolean }[]
}

// Vercel Cron이 하루 한 번(한국 시간 오전 9시) 호출해요
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const fb = firebase()
  if (!fb) return res.status(500).json({ error: 'Push is not configured' })

  const today = todayKst()
  const snap = await fb.db.collection(SUBSCRIPTIONS).get()
  let sent = 0
  let removed = 0

  for (const doc of snap.docs) {
    const sub = doc.data() as Sub
    const t = pushText(sub.lang)
    const due = (sub.items ?? []).filter((it) => !it.done && REMIND_DAYS.includes(daysUntil(it.dueDate, today)))

    for (const it of due) {
      const days = daysUntil(it.dueDate, today)
      try {
        await fb.messaging.send({
          token: sub.token,
          data: { title: t.dueTitle(days), body: t.dueBody(it.title, days), url: '/checklist' },
          webpush: { headers: { Urgency: 'high', TTL: '86400' } },
        })
        sent++
      } catch (e) {
        if (isDeadToken((e as { code?: string }).code)) {
          await doc.ref.delete()
          removed++
          break
        }
      }
    }
  }

  return res.status(200).json({ ok: true, today, subscriptions: snap.size, sent, removed })
}
