import type { VercelRequest, VercelResponse } from '@vercel/node'
import { hasAccess } from './_lib/access.js'
import { firebase, isDeadToken, SUBSCRIPTIONS, tokenId } from './_lib/firebase.js'
import { pushText } from './_lib/pushText.js'

// 내 기기로 테스트 알림 1건을 바로 보내요 (시연·확인용)
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!hasAccess(req)) return res.status(401).json({ error: 'Invalid access code' })

  const fb = firebase()
  if (!fb) return res.status(500).json({ error: 'Push is not configured' })

  const { token, lang } = req.body ?? {}
  if (typeof token !== 'string' || token.length < 20 || token.length > 4096) {
    return res.status(400).json({ error: 'Invalid token' })
  }

  const t = pushText(typeof lang === 'string' ? lang : 'en')
  try {
    await fb.messaging.send({
      token,
      data: { title: t.testTitle, body: t.testBody, url: '/checklist' },
      webpush: { headers: { Urgency: 'high', TTL: '3600' } },
    })
    return res.status(200).json({ ok: true })
  } catch (e) {
    const code = (e as { code?: string }).code
    if (isDeadToken(code)) await fb.db.collection(SUBSCRIPTIONS).doc(tokenId(token)).delete()
    return res.status(502).json({ error: code ?? 'send_failed' })
  }
}
