import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function TasksPage() {
  const { renderTasksPage } = useTeacherPlatformOutlet()
  return renderTasksPage()
}
