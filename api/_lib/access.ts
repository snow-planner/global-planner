import type { VercelRequest } from '@vercel/node'

// 접근 코드가 설정돼 있으면, 코드가 맞는 요청만 통과 (api/chat.ts와 같은 방식)
export function hasAccess(req: VercelRequest) {
  const code = process.env.DEMO_ACCESS_CODE
  return !code || req.headers['x-demo-code'] === code
}
