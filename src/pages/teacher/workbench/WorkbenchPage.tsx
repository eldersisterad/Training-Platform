import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function WorkbenchPage() {
  const { renderWorkbenchPage } = useTeacherPlatformOutlet()
  return renderWorkbenchPage()
}
