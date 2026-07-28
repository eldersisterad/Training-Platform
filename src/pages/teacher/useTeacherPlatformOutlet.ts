import type { ReactNode } from "react"
import { useOutletContext } from "react-router-dom"
import type { AppView, DashboardData } from "@/lib/teacher-data"

export interface TeacherPlatformOutletContext {
  currentClass: string
  currentCareer: string
  dashboardData: DashboardData
  showInsight: boolean
  handleNavigate: (view: AppView) => void
  setCurrentClass: (value: string) => void
  setCurrentCareer: (value: string) => void
  setShowInsight: (value: boolean) => void
  renderTasksPage: () => ReactNode
  renderWorkbenchPage: () => ReactNode
  renderTeacherPage: () => ReactNode
  renderEnterprisePage: () => ReactNode
  renderProfilePage: () => ReactNode
}

export function useTeacherPlatformOutlet() {
  return useOutletContext<TeacherPlatformOutletContext>()
}
