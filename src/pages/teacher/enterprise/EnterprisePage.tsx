import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function EnterprisePage() {
  const { renderEnterprisePage } = useTeacherPlatformOutlet()
  return renderEnterprisePage()
}
