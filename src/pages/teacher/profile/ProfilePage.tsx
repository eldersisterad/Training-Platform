import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function ProfilePage() {
  const { renderProfilePage } = useTeacherPlatformOutlet()
  return renderProfilePage()
}
