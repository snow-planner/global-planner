import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { deleteToken, getMessaging, getToken, isSupported } from 'firebase/messaging'
import { getAccessCode } from './planner'
import type { ViewLang } from '../types'

// Firebase 웹 설정과 VAPID 공개키는 원래 브라우저에 공개되는 값이에요 (비밀 키 아님)
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY

const TOKEN_KEY = 'snow-planner:push-token'
const SW_URL = '/firebase-messaging-sw.js'

export type PushStatus = 'unconfigured' | 'unsupported' | 'ios-install' | 'denied' | 'off' | 'on'

export interface PushItem {
  id: string
  title: string
  dueDate: string // YYYY-MM-DD
  done: boolean
}

function firebaseApp(): FirebaseApp {
  return getApps()[0] ?? initializeApp(config)
}

function isConfigured() {
  return Boolean(config.apiKey && config.projectId && config.messagingSenderId && config.appId && VAPID_KEY)
}

function isIos() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
}

export function savedToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

function saveToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // 저장이 막혀도 이번 화면에서는 동작해요
  }
}

// 지금 이 기기에서 알림을 켤 수 있는지
export async function pushStatus(): Promise<PushStatus> {
  if (!isConfigured()) return 'unconfigured'
  if (isIos() && !isStandalone()) return 'ios-install' // 아이폰은 홈 화면에 추가한 앱에서만 웹 푸시 가능
  if (!('serviceWorker' in navigator) || !('Notification' in window) || !(await isSupported())) return 'unsupported'
  if (Notification.permission === 'denied') return 'denied'
  return Notification.permission === 'granted' && savedToken() ? 'on' : 'off'
}

async function post(path: string, method: 'POST' | 'DELETE', body: unknown) {
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-demo-code': getAccessCode() },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

// 알림 권한을 받고 토큰을 발급해 서버에 구독을 저장해요
export async function enablePush(lang: ViewLang, items: PushItem[]): Promise<PushStatus> {
  const permission = await Notification.requestPermission()
  if (permission === 'denied') return 'denied'
  if (permission !== 'granted') return 'off'

  const registration = await navigator.serviceWorker.register(SW_URL)
  await navigator.serviceWorker.ready
  const token = await getToken(getMessaging(firebaseApp()), { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration })
  if (!token) throw new Error('no_token')

  saveToken(token)
  await syncPush(lang, items)
  return 'on'
}

// 체크 상태·계획이 바뀌면 서버의 구독 항목도 바꿔요
export async function syncPush(lang: ViewLang, items: PushItem[]) {
  const token = savedToken()
  if (!token) return
  await post('/api/subscribe', 'POST', { token, lang, items })
}

export async function disablePush() {
  const token = savedToken()
  saveToken(null)
  if (!token) return
  try {
    await post('/api/subscribe', 'DELETE', { token })
  } finally {
    try {
      await deleteToken(getMessaging(firebaseApp()))
    } catch {
      // 토큰 삭제에 실패해도 서버 구독은 지웠어요
    }
  }
}

// preview가 있으면 그 할 일의 마감 알림 모양으로 "[미리보기]" 알림을 보내요
export async function sendTestPush(lang: ViewLang, preview?: { title: string; days: number }) {
  const token = savedToken()
  if (!token) throw new Error('no_token')
  await post('/api/notify-test', 'POST', { token, lang, preview })
}
