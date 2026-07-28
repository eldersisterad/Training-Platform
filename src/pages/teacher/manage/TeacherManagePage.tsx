import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function TeacherManagePage() {
  const { renderTeacherPage } = useTeacherPlatformOutlet()
  return renderTeacherPage()
}
