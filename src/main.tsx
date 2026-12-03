import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { captureDemoToday } from './utils/today'
import { clearPlanCache } from './services/planner'

try {
  const params = new URLSearchParams(window.location.search)
  localStorage.removeItem('snow-planner:code') // 예전 접근 코드는 더 이상 쓰지 않아요
  captureDemoToday(params.get('today'))
  if (params.has('replan')) clearPlanCache()
} catch {
  // 저장 실패해도 화면은 동작
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
