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
  // 미리보기: 가장 급한 할 일의 마감 알림이 어떻게 오는지 그대로 보여줘요 (제목에 [미리보기] 표시)
  const preview = req.body?.preview
  const previewTitle = typeof preview?.title === 'string' ? preview.title.slice(0, 200) : ''
  const days = Number.isInteger(preview?.days) && preview.days >= 0 && preview.days <= 365 ? preview.days : 7
  const message = previewTitle
    ? { title: `${t.previewPrefix} ${t.dueTitle(days)}`, body: t.dueBody(previewTitle, days) }
    : { title: t.testTitle, body: t.testBody }
  try {
    await fb.messaging.send({
      token,
      data: { ...message, url: '/checklist' },
      webpush: { headers: { Urgency: 'high', TTL: '3600' } },
    })
    return res.status(200).json({ ok: true })
  } catch (e) {
    const code = (e as { code?: string }).code
    if (isDeadToken(code)) await fb.db.collection(SUBSCRIPTIONS).doc(tokenId(token)).delete()
    return res.status(502).json({ error: code ?? 'send_failed' })
  }
}
