
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import '@/styles/index.css'
import { OrgProvider } from '@/context/OrgContext'
import DesignLibrary from '@/pages/DesignLibrary'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import DashboardPage from '@/pages/teacher/dashboard/DashboardPage'
import EnterprisePage from '@/pages/teacher/enterprise/EnterprisePage'
import MapPage from '@/pages/teacher/map/MapPage'
import TeacherManagePage from '@/pages/teacher/manage/TeacherManagePage'
import ProfilePage from '@/pages/teacher/profile/ProfilePage'
import TasksPage from '@/pages/teacher/tasks/TasksPage'
import TeacherPlatformPage from '@/pages/teacher/TeacherPlatformPage'
import WorkbenchPage from '@/pages/teacher/workbench/WorkbenchPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OrgProvider orgCode="teacher-platform">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TeacherPlatformPage />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="map" element={<MapPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="workbench" element={<WorkbenchPage />} />
            <Route path="teacher" element={<TeacherManagePage />} />
            <Route path="enterprise" element={<EnterprisePage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="/design" element={<DesignLibrary />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </OrgProvider>
  </StrictMode>,
)
