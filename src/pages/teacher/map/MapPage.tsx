import { Download, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { classOptions, mapCareerButtons, mapUnits } from "@/lib/teacher-data"
import { cn } from "@/lib/utils"
import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

export default function MapPage() {
  const {
    currentClass,
    currentCareer,
    handleNavigate,
    setCurrentClass,
    setCurrentCareer,
  } = useTeacherPlatformOutlet()

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="border-b border-border-100">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">工程地图</p>
              <CardTitle className="mt-2">岗位能力地图</CardTitle>
              <CardDescription>根据目标岗位查看 6 个能力单元的达成度、关键节点和教学建议。</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={currentClass} onValueChange={setCurrentClass}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue placeholder="请选择班级" />
                </SelectTrigger>
                <SelectContent>
                {classOptions.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                导出工程地图
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3">
            {mapCareerButtons.map((career) => (
              <button
                key={career.id}
                type="button"
                onClick={() => setCurrentCareer(career.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  currentCareer === career.id
                    ? "border-primary-200 bg-primary-50 text-primary-700"
                    : "border-border-100 bg-card text-text-500 hover:border-primary hover:text-primary"
                )}
              >
                {career.label} · {career.percent}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-6">
        {mapUnits.map((unit) => (
          <Card key={unit.id} className={cn(unit.cardClass, unit.featured && "shadow-primary")}>
            <CardHeader className="border-b border-border-100">
              <div className="flex items-center justify-between gap-3">
                <Badge className={unit.badgeClass}>{unit.title}</Badge>
                <span className="text-sm font-semibold text-text-800">{unit.percent}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {unit.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={cn(
                    "rounded-lg border p-3",
                    skill.status === "complete" && "border-emerald-200 bg-emerald-50",
                    skill.status === "active" && "border-blue-200 bg-blue-50",
                    skill.status === "glow" && "border-amber-200 bg-amber-50",
                    skill.status === "locked" && "border-border-100 bg-bg-50"
                  )}
                >
                  <p className="text-sm font-semibold text-text-800">{skill.name}</p>
                  <p className="mt-1 text-xs text-text-500">{skill.meta}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="border-b border-border-100">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>教学建议</CardTitle>
              <CardDescription>班级在“场地部署”表现突出，下一步建议聚焦“点位标定”和“异常原因分析”。</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-sm leading-6 text-text-600">
            建议在完成当前 AGV 任务后，追加 1 次异常诊断微训练，并增加复测流程模板，帮助学生把配置偏差、路径偏航与现场点位问题建立一一对应关系。
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => handleNavigate("tasks")}>查看推荐任务</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
