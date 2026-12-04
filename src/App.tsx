import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ConditionsPage from './pages/ConditionsPage'
import AppLayout from './layouts/AppLayout'
import HomePage from './pages/HomePage'
import CalendarPage from './pages/CalendarPage'
import TasksPage from './pages/TasksPage'
import ChatPage from './pages/ChatPage'
import { ROUTES } from './constants'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.start} element={<ConditionsPage />} />
        {/* 네 화면이 같은 메뉴·상단바를 같이 써요 */}
        <Route element={<AppLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.calendar} element={<CalendarPage />} />
          <Route path={ROUTES.tasks} element={<TasksPage />} />
          <Route path={ROUTES.chat} element={<ChatPage />} />
        </Route>
        <Route path={ROUTES.oldPlan} element={<Navigate to={ROUTES.calendar} replace />} />
        <Route path={ROUTES.oldChecklist} element={<Navigate to={ROUTES.tasks} replace />} />
        <Route path="*" element={<Navigate to={ROUTES.start} replace />} />
      </Routes>
    </BrowserRouter>
  )
}