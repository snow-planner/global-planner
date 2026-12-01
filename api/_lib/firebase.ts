import { cert, getApps, initializeApp, type App } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getMessaging } from 'firebase-admin/messaging'
import { createHash } from 'node:crypto'

// 서비스 계정 JSON은 Vercel 환경변수(FIREBASE_SERVICE_ACCOUNT, Sensitive)에만 있어요
function app(): App | null {
  if (getApps().length > 0) return getApps()[0]
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT
  if (!raw) return null
  try {
    return initializeApp({ credential: cert(JSON.parse(raw)) })
  } catch {
    return null
  }
}

export function firebase() {
  const a = app()
  if (!a) return null
  return { db: getFirestore(a), messaging: getMessaging(a) }
}

export const SUBSCRIPTIONS = 'subscriptions'

// 토큰 원문 대신 해시를 문서 ID로 써요
export function tokenId(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

// 더 이상 쓸 수 없는 토큰이면 true (구독 문서를 지워요)
export function isDeadToken(code: string | undefined) {
  return code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token' || code === 'messaging/invalid-argument'
}
