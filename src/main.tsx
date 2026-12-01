import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { captureDemoToday } from './utils/today'
import { clearPlanCache } from './services/planner'

try {
  const params = new URLSearchParams(window.location.search)
  const code = params.get('code')
  if (code) localStorage.setItem('snow-planner:code', code)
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
