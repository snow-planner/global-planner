import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { clearPlanCache } from './services/planner'

try {
  const params = new URLSearchParams(window.location.search)
  localStorage.removeItem('snow-planner:code') // 예전 접근 코드 안 씀
  localStorage.removeItem('snow-planner:demo-today') // 예전 시연 기준일 삭제
  if (params.has('replan')) clearPlanCache()
} catch {
  // 저장 실패해도 화면은 동작
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
