import { useEffect, useMemo, useRef, useState } from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import {
  AlertTriangle,
  Bot,
  Brain,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileImage,
  FileText,
  FileVideo,
  MessageSquare,
  Plus,
  Upload,
  X,
} from "lucide-react"
import Layout from "@/components/Layout"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
  boardRows,
  classOptions,
  classRecords,
  dashboardDataByClass,
  enterpriseJobs,
  enterprisePlans,
  enterpriseStudents,
  floatingAiReplies,
  mapCareerButtons,
  overviewGradeRows,
  overviewMetrics,
  overviewTaskStatusRows,
  pageNames,
  positionCaps,
  profileSummaryByClass,
  quickTeacherPrompts,
  scatterPoints,
  sidebarNavItems,
  taskItems,
  teacherAiReplies,
  teacherGuideSteps,
  unitCardItems,
  workbenchAiSeedMessages,
  workbenchSteps,
  type AppView,
  type BoardMode,
  type BoardRow,
  type ClassRecord,
  type StudentRecord,
} from "@/lib/teacher-data"

interface ChatMessage {
  id: string
  role: "ai" | "user"
  text: string
}

interface StepIssue {
  reason: string
  createdAt: string
}

interface StepUploadItem {
  name: string
  url?: string
  mime?: string
  size?: number
  status?: "done" | "uploading"
  progress?: number
}

const taskFilterOptions = ["全部任务", ...Array.from(new Set(taskItems.map((item) => item.unit)))]

const teacherTabOptions = [
  { id: "overview", label: "训练概览" },
  { id: "tasks", label: "任务管理" },
  { id: "students", label: "学员管理" },
] as const

const overviewMetricIcons = ["📊", "🎯", "📈", "📚"] as const

const stepStateClasses: Record<BoardRow["steps"][number]["state"], string> = {
  completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  active: "border-amber-200 bg-amber-50 text-amber-700",
  pending: "border-border-100 bg-bg-50 text-text-400",
  delayed: "border-rose-200 bg-rose-50 text-rose-600",
}

const enterpriseStatusClassMap: Record<string, string> = {
  可招聘: "bg-emerald-50 text-emerald-600",
  训练中: "bg-blue-50 text-blue-600",
  停滞预警: "bg-rose-50 text-rose-600",
}

const matchToneClassMap: Record<string, string> = {
  high: "text-emerald-600",
  medium: "text-amber-600",
  low: "text-rose-600",
}

const scatterToneClassMap: Record<string, string> = {
  high: "bg-primary",
  medium: "bg-warning",
  low: "bg-purple-500",
}

const progressVariantMap: Record<string, "default" | "success" | "warning" | "destructive"> = {
  high: "success",
  medium: "warning",
  low: "destructive",
}

type PracticeScoreDetailRow = {
  moduleName: string
  taskName: string
  assessment: string
  score: number
  taskScore: number
  scoreClickable?: boolean
}

const practiceScoreDetailSeedRows: PracticeScoreDetailRow[] = [
  {
    moduleName: "模块一 智慧仓储系统认知",
    taskName: "任务一 智慧仓认知",
    assessment: "知识测验：智慧仓认知",
    score: 70,
    taskScore: 1.4,
  },
  {
    moduleName: "模块一 智慧仓储系统认知",
    taskName: "任务一 智慧仓认知",
    assessment: "案例练习：智慧仓认知",
    score: 100,
    taskScore: 4,
  },
  {
    moduleName: "模块一 智慧仓储系统认知",
    taskName: "任务二 智慧仓运营与策略",
    assessment: "知识测验：智慧仓运营与策略",
    score: 85,
    taskScore: 1.7,
  },
  {
    moduleName: "模块一 智慧仓储系统认知",
    taskName: "任务二 智慧仓运营与策略",
    assessment: "案例练习：智慧仓运营与策略",
    score: 100,
    taskScore: 4,
  },
  {
    moduleName: "模块二 智慧仓运营规划与建模",
    taskName: "任务一 业务需求分析",
    assessment: "知识测验：业务需求分析",
    score: 93,
    taskScore: 1.86,
  },
  {
    moduleName: "模块二 智慧仓运营规划与建模",
    taskName: "任务一 业务需求分析",
    assessment: "实操得分",
    score: 100,
    taskScore: 4,
    scoreClickable: true,
  },
  {
    moduleName: "模块二 智慧仓运营规划与建模",
    taskName: "任务二 业务场景布置",
    assessment: "知识测验：业务场景布置",
    score: 100,
    taskScore: 2,
  },
  {
    moduleName: "模块二 智慧仓运营规划与建模",
    taskName: "任务三 业务流程搭建",
    assessment: "知识测验：业务流程搭建",
    score: 100,
    taskScore: 2,
  },
  {
    moduleName: "模块二 智慧仓运营规划与建模",
    taskName: "任务三 业务流程搭建",
    assessment: "尝试运行案例Mode0000，导出仿真报告并提供优化建议",
    score: 100,
    taskScore: 4,
  },
]

export default function TeacherPlatformPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [currentClass, setCurrentClass] = useState<(typeof classOptions)[number]>("物流工程2301班")
  const [currentCareer, setCurrentCareer] = useState(mapCareerButtons[0].id)
  const [profileCareerName, setProfileCareerName] = useState("智能物流设备实施工程师")
  const [talentCareerFilter, setTalentCareerFilter] = useState("全部岗位")
  const [talentKeyword, setTalentKeyword] = useState("")
  const [taskFilter, setTaskFilter] = useState("全部任务")
  const [taskSearch, setTaskSearch] = useState("")
  const [taskMoreOpenId, setTaskMoreOpenId] = useState<string>("")
  const [progressModalOpen, setProgressModalOpen] = useState(false)
  const [taskMgmtModalOpen, setTaskMgmtModalOpen] = useState(false)
  const [taskMgmtTaskName, setTaskMgmtTaskName] = useState("")
  const [taskMgmtTab, setTaskMgmtTab] = useState<"analytics" | "grades" | "grading" | "activities">("analytics")
  const [practiceScoreDetailOpen, setPracticeScoreDetailOpen] = useState(false)
  const [currentStepId, setCurrentStepId] = useState(workbenchSteps[0].id)
  const [stepChecklist, setStepChecklist] = useState<Record<string, boolean[]>>({})
  const [stepIssues, setStepIssues] = useState<Record<string, StepIssue | null>>({})
  const [stepSubmissions, setStepSubmissions] = useState<Record<string, "completed" | "issue">>({})
  const [issueModalOpen, setIssueModalOpen] = useState(false)
  const [issueDraftReason, setIssueDraftReason] = useState("")
  const [teacherTab, setTeacherTab] = useState<(typeof teacherTabOptions)[number]["id"]>("overview")
  const [boardMode, setBoardMode] = useState<BoardMode>("student")
  const [boardVisible, setBoardVisible] = useState(false)
  const [boardRowsState, setBoardRowsState] = useState<BoardRow[]>(() =>
    boardRows.map((row) => ({
      ...row,
      steps: row.steps.map((step) => ({ ...step })),
    }))
  )
  const [scoreRow, setScoreRow] = useState<BoardRow | null>(null)
  const [scoreValue, setScoreValue] = useState("")
  const [scoreComment, setScoreComment] = useState("")
  const [showInsight, setShowInsight] = useState(true)
  const [expandedUnits, setExpandedUnits] = useState<string[]>(["unit-plan"])
  const [expandedSubUnits, setExpandedSubUnits] = useState<string[]>(["sub-plan"])
  const [stepUploads, setStepUploads] = useState<Record<string, StepUploadItem[]>>({
    step1: [
      { name: "场地全景.jpg", url: "", mime: "image/jpeg", size: 2.3 * 1024 * 1024, status: "done" },
      { name: "地面标线细节.jpg", url: "", mime: "image/jpeg", size: 1.8 * 1024 * 1024, status: "done" },
      { name: "场地检查报告.docx", url: "", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", status: "uploading", progress: 67 },
    ],
    step2: [
      { name: "安装过程-1.jpg", url: "", mime: "image/jpeg", size: 3.1 * 1024 * 1024, status: "done" },
      { name: "安装过程-2.jpg", url: "", mime: "image/jpeg", size: 2.6 * 1024 * 1024, status: "done" },
    ],
    step3: [
      { name: "配置界面截图-1.jpg", url: "", mime: "image/jpeg", size: 1.2 * 1024 * 1024, status: "done" },
      { name: "参数配置记录.xlsx", url: "", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", size: 0.9 * 1024 * 1024, status: "done" },
    ],
    step4: [
      { name: "空载运行视频.mp4", url: "", mime: "video/mp4", size: 45.2 * 1024 * 1024, status: "done" },
      { name: "运行轨迹记录.xlsx", url: "", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", size: 0.8 * 1024 * 1024, status: "done" },
    ],
    step5: [
      { name: "验收报告.docx", url: "", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", size: 2.1 * 1024 * 1024, status: "done" },
      { name: "总结照片.png", url: "", mime: "image/png", size: 1.5 * 1024 * 1024, status: "done" },
    ],
  })
  const [attachmentViewerOpen, setAttachmentViewerOpen] = useState(false)
  const [attachmentViewerFile, setAttachmentViewerFile] = useState<StepUploadItem | null>(null)
  const [workbenchInput, setWorkbenchInput] = useState("")
  const [workbenchMessages, setWorkbenchMessages] = useState<ChatMessage[]>(
    workbenchAiSeedMessages.map((item) => ({ ...item }))
  )
  const [teacherMessages, setTeacherMessages] = useState<ChatMessage[]>([
    {
      id: "teacher-ai-1",
      role: "ai",
      text: "这里是教师指导面板，我会围绕当前步骤为你生成复核建议、偏差分析与复测方案。",
    },
  ])
  const [floatingOpen, setFloatingOpen] = useState(true)
  const [floatingInput, setFloatingInput] = useState("")
  const [floatingMessages, setFloatingMessages] = useState<ChatMessage[]>([
    {
      id: "float-1",
      role: "ai",
      text: "你好，我是小风 Windy。你可以问我班级学情、能力短板或推荐任务。",
    },
  ])
  const [classRecordsState, setClassRecordsState] = useState<ClassRecord[]>(classRecords)
  const [activeClassId, setActiveClassId] = useState(classRecords[0].id)
  const [expandedClassIds, setExpandedClassIds] = useState<string[]>([classRecords[0].id])
  const [activeGroup, setActiveGroup] = useState("全部学员")
  const [studentSearch, setStudentSearch] = useState("")
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([])
  const [selectedProfileId, setSelectedProfileId] = useState(scatterPoints[0].id)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [pendingDeleteClassId, setPendingDeleteClassId] = useState("")
  const [studentImportMenuOpen, setStudentImportMenuOpen] = useState(false)
  const [studentMoveModalOpen, setStudentMoveModalOpen] = useState(false)
  const [studentMoveTargetGroup, setStudentMoveTargetGroup] = useState("全部学员")
  const [studentMoveStudentIds, setStudentMoveStudentIds] = useState<string[]>([])
  const [studentEditModalOpen, setStudentEditModalOpen] = useState(false)
  const [studentEditDraft, setStudentEditDraft] = useState<StudentRecord | null>(null)
  const [pendingRemoveStudentId, setPendingRemoveStudentId] = useState("")
  
  const currentStepRef = useRef<HTMLDivElement>(null)

  const dashboardData = dashboardDataByClass[currentClass]
  const currentStep = workbenchSteps.find((step) => step.id === currentStepId) ?? workbenchSteps[0]
  const currentStepIndex = workbenchSteps.findIndex((step) => step.id === currentStep.id)
  const currentStepPercent = workbenchSteps.length > 0 ? Math.round(((currentStepIndex + 1) / workbenchSteps.length) * 100) : 0
  const activeClassRecord = classRecordsState.find((item) => item.id === activeClassId) ?? classRecordsState[0]
  const currentStepIssue = stepIssues[currentStep.id] ?? null
  const currentStepChecklist = stepChecklist[currentStep.id] ?? []
  const currentStepChecklistCheckedCount = currentStepChecklist.filter(Boolean).length
  const currentStepChecklistAllChecked = currentStepChecklist.length > 0 && currentStepChecklistCheckedCount === currentStepChecklist.length
  const currentStepCanSubmit =
    currentStep.id === "theory" || currentStep.id === "summary" || Boolean(currentStepIssue) || currentStepChecklistAllChecked

  const filteredTasks = useMemo(() => {
    return taskItems.filter((task) => {
      const matchesFilter = taskFilter === "全部任务" || task.unit === taskFilter
      const keyword = taskSearch.trim().toLowerCase()
      const matchesSearch =
        keyword.length === 0 ||
        task.title.toLowerCase().includes(keyword) ||
        task.unit.toLowerCase().includes(keyword) ||
        task.subUnit.toLowerCase().includes(keyword)
      return matchesFilter && matchesSearch
    })
  }, [taskFilter, taskSearch])

  const activeStudents = useMemo(() => {
    return activeClassRecord.students.filter((student) => {
      const matchesGroup = activeGroup === "全部学员" || student.group === activeGroup
      const keyword = studentSearch.trim().toLowerCase()
      const matchesKeyword =
        keyword.length === 0 ||
        student.name.toLowerCase().includes(keyword) ||
        student.studentId.toLowerCase().includes(keyword) ||
        student.account.toLowerCase().includes(keyword)
      return matchesGroup && matchesKeyword
    })
  }, [activeClassRecord.students, activeGroup, studentSearch])

  const profileSummary = profileSummaryByClass[currentClass]
  const selectedProfile = scatterPoints.find((item) => item.id === selectedProfileId) ?? scatterPoints[0]
  const routeSegment = location.pathname.split("/").filter(Boolean)[0]
  const currentView = (routeSegment && routeSegment in pageNames ? routeSegment : "dashboard") as AppView

  const filteredTalentPoints = useMemo(() => {
    const keyword = talentKeyword.trim().toLowerCase()
    return scatterPoints.filter((point) => {
      const matchesCareer = talentCareerFilter === "全部岗位" || talentCareerFilter === profileCareerName
      const matchesKeyword = keyword.length === 0 || point.name.toLowerCase().includes(keyword)
      return matchesCareer && matchesKeyword
    })
  }, [profileCareerName, talentCareerFilter, talentKeyword])

  const visibleBoardRows = useMemo(() => boardRowsState.filter((row) => row.dataMode === boardMode), [boardRowsState, boardMode])

  const visibleBoardStepLabels = useMemo(() => {
    const labels: string[] = []
    visibleBoardRows.forEach((row) => {
      row.steps.forEach((step) => {
        if (!labels.includes(step.label)) labels.push(step.label)
      })
    })
    return labels
  }, [visibleBoardRows])

  const currentScoreStep = useMemo(() => {
    if (!scoreRow) return null
    return (
      scoreRow.steps.find((step) => step.state === "active") ??
      scoreRow.steps.find((step) => step.state === "delayed") ??
      scoreRow.steps.find((step) => step.state === "pending") ??
      scoreRow.steps[scoreRow.steps.length - 1] ??
      null
    )
  }, [scoreRow])

  const currentScoreStepId = useMemo(() => {
    if (!currentScoreStep) return ""
    if (currentScoreStep.label === "理论") return "theory"
    if (currentScoreStep.label === "总结") return "summary"
    if (/^\d+$/.test(currentScoreStep.label)) return `step${currentScoreStep.label}`
    return ""
  }, [currentScoreStep])

  const currentScoreWorkbenchStep = useMemo(
    () => workbenchSteps.find((step) => step.id === currentScoreStepId) ?? null,
    [currentScoreStepId]
  )
  
  useEffect(() => {
    if (currentStepRef.current && scoreRow) {
      setTimeout(() => {
        currentStepRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }, 100)
    }
  }, [scoreRow])

  useEffect(() => {
    if (!taskMoreOpenId) return
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      if (target.closest(`[data-task-more-id="${taskMoreOpenId}"]`)) return
      setTaskMoreOpenId("")
    }
    window.addEventListener("click", handleClick)
    return () => window.removeEventListener("click", handleClick)
  }, [taskMoreOpenId])

  useEffect(() => {
    if (!studentImportMenuOpen) return
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      if (target.closest(`[data-student-import="root"]`)) return
      setStudentImportMenuOpen(false)
    }
    window.addEventListener("click", handleClick)
    return () => window.removeEventListener("click", handleClick)
  }, [studentImportMenuOpen])

  useEffect(() => {
    if (!practiceScoreDetailOpen) return
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPracticeScoreDetailOpen(false)
    }
    window.addEventListener("keydown", handleKeydown)
    return () => window.removeEventListener("keydown", handleKeydown)
  }, [practiceScoreDetailOpen])

  function handleNavigate(view: AppView) {
    navigate(view === "dashboard" ? "/dashboard" : `/${view}`)
  }

  function handleTaskJump(view: AppView, tab?: "tasks") {
    handleNavigate(view)
    if (view === "teacher" && tab === "tasks") {
      setTeacherTab("tasks")
      setBoardVisible(true)
    }
  }

  function handleOpenTaskManagement(taskName: string) {
    setTaskMgmtTaskName(taskName)
    setTaskMgmtTab("analytics")
    setTaskMgmtModalOpen(true)
  }

  function formatTwoDecimal(value: number | undefined) {
    if (typeof value !== "number" || Number.isNaN(value)) return "0.00"
    return value.toFixed(2)
  }

  function handleStepSwitch(stepId: string) {
    setCurrentStepId(stepId)
  }

  function getWorkbenchStepIdFromBoardLabel(label: string) {
    if (label === "理论") return "theory"
    if (label === "总结") return "summary"
    const numeric = label.match(/\d+/)?.[0]
    if (numeric) return `step${numeric}`
    return ""
  }

  function buildChecklistPreview(stepId: string, state: BoardRow["steps"][number]["state"]) {
    const workbenchStep = workbenchSteps.find((item) => item.id === stepId)
    const guideCount = workbenchStep?.guide.length ?? 0
    const existing = stepChecklist[stepId]
    if (existing && existing.length === guideCount) return existing
    if (guideCount === 0) return []
    if (state === "completed") return Array.from({ length: guideCount }, () => true)
    if (state === "active") return Array.from({ length: guideCount }, (_, index) => index < Math.max(0, guideCount - 1))
    if (state === "delayed") return Array.from({ length: guideCount }, (_, index) => index < Math.max(0, Math.floor(guideCount / 2)))
    return Array.from({ length: guideCount }, () => false)
  }

  function handleSubmitStepAndSwitch(nextStepId: string) {
    setStepSubmissions((prev) => {
      const status =
        currentStepIssue
          ? "issue"
          : currentStep.id === "theory" || currentStep.id === "summary" || currentStepChecklistAllChecked
            ? "completed"
            : undefined
      if (!status) return prev
      return { ...prev, [currentStep.id]: status }
    })
    setCurrentStepId(nextStepId)
  }

  useEffect(() => {
    if (currentStep.id === "theory" || currentStep.id === "summary") return
    setStepChecklist((prev) => {
      if (prev[currentStep.id]) return prev
      return {
        ...prev,
        [currentStep.id]: currentStep.guide.map(() => false),
      }
    })
  }, [currentStep.id, currentStep.guide])

  function handleToggleChecklist(stepId: string, index: number, checked: boolean) {
    setStepChecklist((prev) => {
      const next = [...(prev[stepId] ?? [])]
      next[index] = checked
      return { ...prev, [stepId]: next }
    })
  }

  function handleOpenIssueModal() {
    setIssueDraftReason(currentStepIssue?.reason ?? "")
    setIssueModalOpen(true)
  }

  function handleConfirmIssue() {
    const reason = issueDraftReason.trim()
    if (!reason) return
    setStepIssues((prev) => ({
      ...prev,
      [currentStep.id]: {
        reason,
        createdAt: new Date().toISOString(),
      },
    }))
    setIssueModalOpen(false)
  }

  function handleClearIssue(stepId: string) {
    setStepIssues((prev) => ({ ...prev, [stepId]: null }))
  }

  function handleUploadChange(stepId: string, files: FileList | null) {
    if (!files || files.length === 0) return
    const items: StepUploadItem[] = Array.from(files).map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
      mime: file.type,
      size: file.size,
      status: "done",
    }))
    setStepUploads((prev) => ({
      ...prev,
      [stepId]: [...(prev[stepId] ?? []), ...items],
    }))
  }

  function handleRemoveUpload(stepId: string, fileName: string) {
    setStepUploads((prev) => ({
      ...prev,
      [stepId]: (prev[stepId] ?? []).filter((item) => {
        if (item.name !== fileName) return true
        if (item.url && item.url.startsWith("blob:")) URL.revokeObjectURL(item.url)
        return false
      }),
    }))
  }

  function handleOpenAttachment(file: StepUploadItem) {
    setAttachmentViewerFile(file)
    setAttachmentViewerOpen(true)
  }

  function getAttachmentKind(file: StepUploadItem) {
    const mime = file.mime ?? ""
    if (mime.startsWith("image/")) return "image"
    if (mime.startsWith("video/")) return "video"
    if (mime === "application/pdf") return "pdf"
    const lower = file.name.toLowerCase()
    if (lower.endsWith(".pdf")) return "pdf"
    if (/\.(png|jpg|jpeg|gif|webp|bmp|svg)$/.test(lower)) return "image"
    if (/\.(mp4|webm|ogg|mov)$/.test(lower)) return "video"
    return "other"
  }

  function formatFileSize(bytes: number | undefined) {
    if (!bytes || Number.isNaN(bytes)) return ""
    const mb = bytes / (1024 * 1024)
    if (mb >= 1) return `${mb.toFixed(1)} MB`
    const kb = bytes / 1024
    return `${Math.max(1, Math.round(kb))} KB`
  }

  function handleWorkbenchSend() {
    const text = workbenchInput.trim()
    if (!text) return
    const nextMessages = [
      ...workbenchMessages,
      { id: `workbench-user-${Date.now()}`, role: "user" as const, text },
    ]
    const replyPool = [
      "场地检查建议先看地面平整度、导航区域净空和充电站位置，这三项最容易影响后续调试稳定性。",
      "系统配置阶段要重点核对导航路径、关键站点和调度规则，建议学生同步输出参数截图，便于教师评分追溯。",
      "如果调试运行出现偏航，优先排查二维码标签完整性、回转半径设置和急停阈值是否过于保守。",
    ]
    setWorkbenchMessages([
      ...nextMessages,
      {
        id: `workbench-ai-${Date.now()}`,
        role: "ai",
        text: replyPool[nextMessages.length % replyPool.length],
      },
    ])
    setWorkbenchInput("")
  }

  function handleTeacherPrompt(prompt: string) {
    const reply = teacherAiReplies[prompt] ?? "我已经记录该指导问题，建议结合学生上传材料和步骤状态进一步复核。"
    setTeacherMessages((prev) => [
      ...prev,
      { id: `teacher-user-${Date.now()}`, role: "user", text: prompt },
      { id: `teacher-ai-${Date.now() + 1}`, role: "ai", text: reply },
    ])
  }

  function handleFloatingSend() {
    const text = floatingInput.trim()
    if (!text) return
    const nextMessages = [
      ...floatingMessages,
      { id: `float-user-${Date.now()}`, role: "user" as const, text },
      {
        id: `float-ai-${Date.now() + 1}`,
        role: "ai" as const,
        text: floatingAiReplies[(floatingMessages.length + 1) % floatingAiReplies.length],
      },
    ]
    setFloatingMessages(nextMessages)
    setFloatingInput("")
  }

  function toggleUnit(id: string) {
    setExpandedUnits((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function toggleSubUnit(id: string) {
    setExpandedSubUnits((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function handleSelectAllStudents(checked: boolean) {
    setSelectedStudentIds(checked ? activeStudents.map((item) => item.id) : [])
  }

  function handleToggleStudent(studentId: string, checked: boolean) {
    setSelectedStudentIds((prev) => {
      if (checked) return [...new Set([...prev, studentId])]
      return prev.filter((item) => item !== studentId)
    })
  }

  function handleAddClass() {
    const nextIndex = classRecordsState.length + 1
    const nextClass: ClassRecord = {
      id: `class-${Date.now()}`,
      name: `新建班级 ${nextIndex}`,
      description: "新建班级描述待完善",
      groups: ["全部学员", "未分组"],
      students: [],
    }
    setClassRecordsState((prev) => [...prev, nextClass])
    setActiveClassId(nextClass.id)
    setExpandedClassIds((prev) => [...new Set([...prev, nextClass.id])])
    setActiveGroup("全部学员")
  }

  function handleDeleteClass() {
    if (!pendingDeleteClassId || classRecordsState.length <= 1) return
    const nextClasses = classRecordsState.filter((item) => item.id !== pendingDeleteClassId)
    setClassRecordsState(nextClasses)
    setActiveClassId(nextClasses[0].id)
    setExpandedClassIds((prev) => prev.filter((item) => item !== pendingDeleteClassId))
    setActiveGroup("全部学员")
    setPendingDeleteClassId("")
  }

  function handleAddGroup(classId: string) {
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === classId
          ? {
              ...item,
              groups: [...item.groups, `新分组 ${item.groups.length}`],
            }
          : item
      )
    )
  }

  function handleRemoveGroup(classId: string, groupName: string) {
    if (groupName === "全部学员") return
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === classId
          ? {
              ...item,
              groups: item.groups.filter((group) => group !== groupName),
              students: item.students.map((student) =>
                student.group === groupName ? { ...student, group: "未分组" } : student
              ),
            }
          : item
      )
    )
    if (activeClassId === classId) setActiveGroup("全部学员")
  }

  function handleCancelLeader(studentId: string) {
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === activeClassId
          ? {
              ...item,
              students: item.students.map((student) =>
                student.id === studentId ? { ...student, role: "组员" } : student
              ),
            }
          : item
      )
    )
  }

  function handleOpenMoveStudents(studentIds: string[]) {
    setStudentMoveStudentIds(studentIds)
    setStudentMoveTargetGroup(activeGroup === "全部学员" ? "未分组" : activeGroup)
    setStudentMoveModalOpen(true)
  }

  function handleConfirmMoveStudents() {
    if (!studentMoveTargetGroup) return
    if (studentMoveStudentIds.length === 0) return
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === activeClassId
          ? {
              ...item,
              students: item.students.map((student) =>
                studentMoveStudentIds.includes(student.id) ? { ...student, group: studentMoveTargetGroup } : student
              ),
            }
          : item
      )
    )
    setSelectedStudentIds((prev) => prev.filter((id) => !studentMoveStudentIds.includes(id)))
    setStudentMoveModalOpen(false)
    setStudentMoveStudentIds([])
  }

  function handleOpenEditStudent(student: StudentRecord) {
    setStudentEditDraft({ ...student })
    setStudentEditModalOpen(true)
  }

  function handleSaveEditStudent() {
    if (!studentEditDraft) return
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === activeClassId
          ? {
              ...item,
              students: item.students.map((student) =>
                student.id === studentEditDraft.id
                  ? {
                      ...studentEditDraft,
                      name: studentEditDraft.name.trim() || student.name,
                      account: studentEditDraft.account.trim() || student.account,
                      studentId: studentEditDraft.studentId.trim() || student.studentId,
                    }
                  : student
              ),
            }
          : item
      )
    )
    setStudentEditModalOpen(false)
    setStudentEditDraft(null)
  }

  function handleRemoveStudent(studentId: string) {
    setClassRecordsState((prev) =>
      prev.map((item) =>
        item.id === activeClassId
          ? {
              ...item,
              students: item.students.filter((student) => student.id !== studentId),
            }
          : item
      )
    )
    setSelectedStudentIds((prev) => prev.filter((item) => item !== studentId))
  }

  function handleConfirmRemoveStudent() {
    if (!pendingRemoveStudentId) return
    handleRemoveStudent(pendingRemoveStudentId)
    setPendingRemoveStudentId("")
  }

  function handleExportStudents(studentIds?: string[]) {
    const today = new Date()
    const dateLabel = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
    const rows = activeClassRecord.students
      .filter((student) => (studentIds ? studentIds.includes(student.id) : true))
      .map((student) => `${student.name},${student.account},${student.studentId},${student.role},${student.group},${student.joined}`)
      .join("\n")
    const header = "\ufeff姓名,账号,学号,身份,所在分组,加入时间\n"
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `学员导出_${activeClassRecord.name}_${dateLabel}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  function getBoardRowProgressPercent(steps: BoardRow["steps"]) {
    if (steps.length === 0) return 0
    const completedCount = steps.filter((step) => step.state === "completed" || step.state === "active").length
    return Math.round((completedCount / steps.length) * 100)
  }

  function handleScoreSubmit() {
    const numericScore = Number(scoreValue)
    if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100 || !scoreRow || !currentScoreStep) return

    setBoardRowsState((prev) =>
      prev.map((row) => {
        if (row.id !== scoreRow.id) return row

        const currentIndex = row.steps.findIndex((step) => step.label === currentScoreStep.label)
        const nextSteps = row.steps.map((step, index) =>
          index === currentIndex
            ? {
                ...step,
                state: "completed" as const,
              }
            : { ...step }
        )

        const nextActiveIndex = nextSteps.findIndex(
          (step, index) => index > currentIndex && (step.state === "pending" || step.state === "delayed")
        )

        if (nextActiveIndex !== -1) {
          nextSteps[nextActiveIndex] = {
            ...nextSteps[nextActiveIndex],
            state: "active",
          }
        }

        return {
          ...row,
          steps: nextSteps,
          progress: `${getBoardRowProgressPercent(nextSteps)}%`,
        }
      })
    )

    setScoreRow(null)
    setScoreValue("")
    setScoreComment("")
  }

  function handleExportProfile() {
    const header = "\ufeff班级,目标岗位,整体适配度,姓名,适配度,训练进度,分组\n"
    const rows = scatterPoints
      .map(
        (item) =>
          `${currentClass},智能物流设备实施工程师,${profileSummary.overall},${item.name},${item.match}%,${item.progress}%,${item.group}`
      )
      .join("\n")
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `能力档案_${currentClass}_智能物流设备实施工程师_2026-07-06.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  function renderTasksView() {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="border-b border-border-100">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">ENGINEERING TASK LIBRARY</p>
                <CardTitle className="mt-2 text-[28px] leading-tight">工程任务库</CardTitle>
                <CardDescription className="mt-3 text-[13px] leading-6 text-text-500">
                  以企业真实作业场景为载体，把知识转化为可验证的工程能力，并服务于教学组织与过程评价。
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={currentClass} onValueChange={(value) => setCurrentClass(value as (typeof classOptions)[number])}>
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
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  创建任务包
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="flex flex-col gap-4 rounded-xl border border-border-100 bg-card p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-bg-50 text-text-600">↻</div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">上次进行</p>
                  <p className="mt-2 text-[16px] font-semibold text-text-900">智慧仓业务需求分析</p>
                  <p className="mt-1 text-[12px] text-text-500">规划设计 · 业务需求分析 · 上次进行时间 2026.06.23</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate("workbench")}
                className="text-[12px] font-semibold text-primary hover:text-primary-700"
              >
                继续此任务 →
              </button>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-border-100 bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-border-100 bg-bg-50 px-4 py-2 text-text-500 lg:max-w-sm">
                <span className="text-[12px]">⌕</span>
                <input
                  value={taskSearch}
                  onChange={(event) => setTaskSearch(event.target.value)}
                  placeholder="搜索任务、设备或能力点"
                  className="w-full bg-transparent text-[12px] outline-none placeholder:text-text-400"
                />
              </div>
              <div className="flex flex-1 items-center gap-3 lg:justify-end">
                <div className="flex flex-1 flex-nowrap gap-2 overflow-x-auto">
                  {taskFilterOptions.map((item) => {
                    const count =
                      item === "全部任务"
                        ? taskItems.length
                        : taskItems.filter((task) => task.unit === item).length
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTaskFilter(item)}
                        className={cn(
                          "flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-[12px] font-semibold transition-colors",
                          taskFilter === item
                            ? "border-primary-200 bg-primary-50 text-primary-700"
                            : "border-border-100 bg-bg-50 text-text-500 hover:border-primary hover:text-primary"
                        )}
                      >
                        {item}
                        <span className="text-[11px] font-semibold text-text-400">{count}</span>
                      </button>
                    )
                  })}
                </div>
                <Button size="sm" variant="outline" className="shrink-0">
                  筛选
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid gap-[18px] md:grid-cols-2">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="overflow-hidden rounded-[18px] border border-[#dfe7e9] bg-card shadow-[0_14px_34px_rgba(20,50,57,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#cce4e2] hover:shadow-[0_18px_40px_rgba(20,50,57,0.1)]"
                >
                  <div className="grid min-h-[252px] grid-cols-[38%_62%]">
                    <div className="relative overflow-hidden bg-gradient-to-br from-bg-50 to-card">
                      <div className="absolute inset-0">
                        <div className="absolute inset-x-[-16%] top-[35%] h-[140%] origin-top [transform:perspective(220px)_rotateX(55deg)] bg-[linear-gradient(rgba(8,127,120,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(8,127,120,0.08)_1px,transparent_1px)] [background-size:24px_24px]" />
                      </div>
                      <div className="absolute left-[35%] bottom-[28%] h-[55px] w-[115px] rounded-[8px_8px_16px_16px] border border-[#087f78] bg-card shadow-[0_8px_20px_rgba(8,127,120,0.15)] [transform:skewY(-4deg)]">
                        <div className="absolute left-[31px] top-[-19px] h-[22px] w-[56px] border border-border-100 bg-bg-50" />
                        <div className="absolute left-[12px] top-[12px] h-[7px] w-[7px] rounded-full bg-[#087f78] shadow-[0_0_9px_#087f78]" />
                      </div>
                      <div className="absolute right-[18px] top-[42px] h-[85px] w-[60px] border-2 border-[#36575d] after:absolute after:inset-x-0 after:top-[27px] after:h-[2px] after:bg-[#36575d] after:shadow-[0_28px_0_#36575d]" />
                      <div className="absolute right-[94px] top-[25px] h-[85px] w-[60px] border-2 border-[#36575d] after:absolute after:inset-x-0 after:top-[27px] after:h-[2px] after:bg-[#36575d] after:shadow-[0_28px_0_#36575d]" />
                    </div>
                    <div className="flex flex-col p-[16px_18px]">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#f5f3ff] px-3 py-1 text-[10px] font-semibold text-[#0d9488]">
                          {task.unit}
                        </span>
                        <span className="rounded-md bg-[#dcfce7] px-3 py-1 text-[10px] font-semibold text-[#16a34a]">
                          {task.subUnit}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[14px] font-semibold leading-[1.42] text-[#10252a]">{task.title}</h3>
                      <p className="mt-2 text-[11px] leading-[1.7] text-[#7b8e93]">{task.description}</p>
                      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[#7f9196]">
                        <span>{task.hours}</span>
                        <span>{task.participants}</span>
                      </div>
                      <div className="mt-auto grid gap-3 border-t border-[#e8edef] pt-3">
                        <div>
                          <div className="flex items-center justify-between text-[11px]">
                            <small className="text-[#7b8e93]">任务进度</small>
                            <b className="text-[#10252a]">{task.progress}%</b>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-border-100">
                            <div className="h-2 rounded-full bg-primary" style={{ width: `${task.progress}%` }} />
                          </div>
                        </div>
                        <div className="text-[11px] text-[#7b8e93]">{task.groups}</div>
                        <div className="flex flex-nowrap items-center gap-2 overflow-x-auto">
                          <button
                            type="button"
                            className="secondary-action h-8 rounded-md bg-[#f0f5f6] px-3 text-[12px] font-semibold text-[#475f65] transition-colors hover:bg-[#e5eef0] hover:text-[#1a3b40]"
                            onClick={() => handleTaskJump("teacher", "tasks")}
                          >
                            任务设置
                          </button>
                          <button
                            type="button"
                            className="secondary-action h-8 rounded-md bg-[#f0f5f6] px-3 text-[12px] font-semibold text-[#475f65] transition-colors hover:bg-[#e5eef0] hover:text-[#1a3b40]"
                            onClick={() => handleTaskJump("teacher", "tasks")}
                          >
                            学员管理
                          </button>
                          <button
                            type="button"
                            className="secondary-action h-8 rounded-md bg-[#f0f5f6] px-3 text-[12px] font-semibold text-[#475f65] transition-colors hover:bg-[#e5eef0] hover:text-[#1a3b40]"
                            onClick={() => setProgressModalOpen(true)}
                          >
                            进度管理
                          </button>
                          <button
                            type="button"
                            className="secondary-action h-8 rounded-md bg-[#f0f5f6] px-3 text-[12px] font-semibold text-[#475f65] transition-colors hover:bg-[#e5eef0] hover:text-[#1a3b40]"
                            onClick={() => handleOpenTaskManagement(task.title)}
                          >
                            课后管理
                          </button>
                          <button
                            type="button"
                            className="primary-inline-action h-8 rounded-md bg-[linear-gradient(135deg,#14373e,#1b4950)] px-3 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(20,55,62,0.16)] transition hover:-translate-y-[1px] hover:shadow-[0_6px_16px_rgba(20,55,62,0.22)]"
                            onClick={() => handleNavigate("workbench")}
                          >
                            查看任务
                          </button>
                          <div data-task-more-id={task.id} className="relative">
                            <button
                              type="button"
                              title="更多操作"
                              className="task-more-btn grid h-8 w-8 place-items-center rounded-md border border-[#d8e4e6] bg-[#f7fbfb] text-[18px] leading-none text-[#476167] transition hover:border-[#bdded9] hover:bg-[#edf5f5] hover:text-[#143a3f]"
                              onClick={() => setTaskMoreOpenId((prev) => (prev === task.id ? "" : task.id))}
                            >
                              ⋯
                            </button>
                            {taskMoreOpenId === task.id && (
                              <div className="absolute bottom-[calc(100%+4px)] right-0 z-50 min-w-[120px] rounded-lg border border-[#e8edef] bg-card p-1 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                                <button
                                  type="button"
                                  className="block w-full rounded-md px-3 py-2 text-left text-[12px] text-[#163338] hover:bg-[#f3f8f9]"
                                  onClick={() => setTaskMoreOpenId("")}
                                >
                                  任务编辑
                                </button>
                                <button
                                  type="button"
                                  className="block w-full rounded-md px-3 py-2 text-left text-[12px] text-primary hover:bg-[#e6faf8]"
                                  onClick={() => setTaskMoreOpenId("")}
                                >
                                  删除任务
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  function renderWorkbenchView() {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="border-b border-border-100">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">任务工作台</p>
                <CardTitle className="mt-2">AGV 入库作业场景部署与调试</CardTitle>
                <CardDescription>左侧步骤导航，中间操作区，右侧 AI/教师指导面板。</CardDescription>
              </div>
              <div className="rounded-lg border border-border-100 bg-bg-50 px-4 py-3">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-text-400">步骤进度</p>
                    <p className="mt-1 text-sm font-semibold text-text-800">
                      {currentStepIndex + 1}/{workbenchSteps.length}
                    </p>
                  </div>
                  <div className="h-2 w-32 rounded-full bg-border-100">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${currentStepPercent}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[220px_minmax(0,1fr)_320px]">
          <Card className="xl:sticky xl:top-24">
            <CardHeader className="border-b border-border-100">
              <CardTitle className="text-base">步骤导航</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 p-4">
              {workbenchSteps.map((step, index) => {
                const submission = stepSubmissions[step.id]
                const issue = stepIssues[step.id]
                const checklist = stepChecklist[step.id] ?? []
                const allChecked = checklist.length > 0 && checklist.every(Boolean)
                const state = submission ?? (issue ? "issue" : allChecked ? "completed" : null)

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepSwitch(step.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors",
                      currentStep.id === step.id
                        ? "border-primary-200 bg-primary-50"
                        : state === "issue"
                          ? "border-rose-200 bg-rose-50"
                          : state === "completed"
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-border-100 bg-bg-50 hover:border-primary hover:text-primary"
                    )}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-card text-xs font-semibold text-text-700">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text-800">{step.shortTitle}</p>
                      <p className="text-xs text-text-500">{step.progress}</p>
                    </div>
                    {state === "issue" ? <span className="text-xs font-semibold text-rose-600">!</span> : null}
                  </button>
                )
              })}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader className="border-b border-border-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle>{currentStep.title}</CardTitle>
                    <CardDescription>{currentStep.subtitle}</CardDescription>
                  </div>
                  {currentStepIssue ? (
                    <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100">遇到问题</Badge>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                {currentStep.id === "theory" ? (
                  <>
                    <div className="rounded-xl bg-text-900 p-8 text-center text-white">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                        <span className="text-2xl">▶</span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold">AGV 入库作业操作规范</h3>
                      <p className="mt-2 text-sm text-white/70">点击开始学习 · 时长 12:30</p>
                      <Button className="mt-6">开始学习</Button>
                    </div>
                    <div className="grid gap-3">
                      {[
                        "AGV 操作手册 V2.1.pdf",
                        "入库场景部署方案.pptx",
                        "AGV 部署演示视频.mp4",
                      ].map((resource) => (
                        <div key={resource} className="flex items-center justify-between rounded-lg border border-border-100 bg-bg-50 px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card">📄</div>
                            <div>
                              <p className="text-sm font-semibold text-text-800">{resource}</p>
                              <p className="text-xs text-text-500">点击下载资源包</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            下载
                          </Button>
                        </div>
                      ))}
                    </div>
                  </>
                ) : currentStep.id === "summary" ? (
                  <div className="space-y-6">
                    <div className="rounded-xl border border-primary-100 bg-primary-50 p-6 text-center">
                      <p className="text-sm text-text-500">总体评分</p>
                      <p className="mt-2 text-5xl font-bold text-primary-700">85</p>
                      <p className="mt-2 text-sm text-text-600">已完成步骤得分平均值，建议补充 step3 评分并更新总结报告。</p>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {[
                        "理论学习 · 已完成",
                        "步骤一 · 92 分",
                        "步骤二 · 88 分",
                        "步骤三 · 待评分",
                        "步骤四 · 待提交",
                        "步骤五 · 待提交",
                      ].map((item) => (
                        <div key={item} className="rounded-lg border border-border-100 bg-bg-50 px-4 py-3 text-sm text-text-700">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl border border-border-100 bg-bg-50 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-text-800">任务要求</p>
                          <p className="mt-1 text-xs text-text-500">
                            已完成 {currentStepChecklistCheckedCount}/{currentStepChecklist.length}
                            {currentStepChecklistAllChecked ? " · 可提交" : ""}
                          </p>
                        </div>
                        {currentStepIssue ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-rose-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                            onClick={() => handleClearIssue(currentStep.id)}
                          >
                            取消问题标记
                          </Button>
                        ) : null}
                      </div>
                      {currentStepIssue ? (
                        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="mt-0.5 h-4 w-4" />
                            <div className="flex-1">
                              <p className="font-semibold">已标记遇到问题</p>
                              <p className="mt-1 text-xs text-rose-700/90">{currentStepIssue.reason}</p>
                            </div>
                          </div>
                        </div>
                      ) : null}
                      <ol className="mt-4 space-y-2">
                        {currentStep.guide.map((guide, index) => {
                          const checked = currentStepChecklist[index] ?? false
                          return (
                            <li
                              key={`${currentStep.id}-${index}`}
                              className={cn(
                                "flex items-start gap-3 rounded-lg border border-border-100 bg-card px-4 py-3 text-sm leading-6 text-text-700",
                                checked && "text-text-400 line-through"
                              )}
                            >
                              <Checkbox
                                checked={checked}
                                onCheckedChange={(value) => handleToggleChecklist(currentStep.id, index, Boolean(value))}
                                className="mt-1"
                              />
                              <span className="flex-1">{guide}</span>
                            </li>
                          )
                        })}
                      </ol>
                    </div>
                    <div className="rounded-xl border border-dashed border-border-200 bg-bg-50 p-6 text-center">
                      <Upload className="mx-auto h-8 w-8 text-text-400" />
                      <p className="mt-3 text-sm font-semibold text-text-700">点击或拖拽文件到此处上传</p>
                      <p className="mt-1 text-xs text-text-500">支持照片、视频、PDF、Word、Excel 等格式</p>
                      <label className="mt-4 inline-flex cursor-pointer items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white">
                        选择文件
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
                          className="hidden"
                          onChange={(event) => handleUploadChange(currentStep.id, event.target.files)}
                        />
                      </label>
                    </div>
                    <div className="space-y-3">
                      {(stepUploads[currentStep.id] ?? []).map((file, index) => {
                        const kind = getAttachmentKind(file)
                        const icon = kind === "image" ? "📷" : kind === "video" ? "🎥" : kind === "pdf" ? "📑" : "📄"
                        const isUploading = file.status === "uploading"
                        return (
                          <div
                            key={`${currentStep.id}-${file.name}-${index}`}
                            className="flex items-center gap-4 rounded-lg border border-border-100 bg-card px-4 py-3"
                          >
                            <span className="text-xl">{icon}</span>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-text-800">{file.name}</p>
                              <p className="text-xs text-text-500">
                                {isUploading
                                  ? `上传中 ${file.progress}%`
                                  : `${formatFileSize(file.size)} · 已上传`}
                              </p>
                              {isUploading && (
                                <div className="mt-2 h-2 w-full rounded-full bg-border-100 overflow-hidden">
                                  <div
                                    className="h-full bg-primary transition-all"
                                    style={{ width: `${file.progress ?? 0}%` }}
                                  />
                                </div>
                              )}
                            </div>
                            {isUploading ? null : (
                              <>
                                <span className="text-emerald-600 font-semibold text-lg">✓</span>
                                <button
                                  type="button"
                                  className="text-text-500 hover:text-rose-600 text-2xl leading-none"
                                  onClick={() => handleRemoveUpload(currentStep.id, file.name)}
                                >
                                  ×
                                </button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleOpenAttachment(file)}
                                >
                                  查看
                                </Button>
                              </>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter className="justify-between">
                <Button
                  variant="ghost"
                  disabled={currentStepIndex === 0}
                  onClick={() => handleStepSwitch(workbenchSteps[Math.max(0, currentStepIndex - 1)].id)}
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  返回上一步
                </Button>
                <div className="flex flex-wrap items-center gap-2">
                  {currentStep.id !== "theory" && currentStep.id !== "summary" ? (
                    <Button
                      variant="outline"
                      className="border-rose-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                      onClick={handleOpenIssueModal}
                    >
                      遇到问题
                    </Button>
                  ) : null}
                  <Button
                    disabled={currentStepIndex === workbenchSteps.length - 1 || !currentStepCanSubmit}
                    onClick={() =>
                      handleSubmitStepAndSwitch(workbenchSteps[Math.min(workbenchSteps.length - 1, currentStepIndex + 1)].id)
                    }
                  >
                    提交并进入下一步
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader className="border-b border-border-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bot className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="text-base">AI 实训助手</CardTitle>
                      <CardDescription>围绕当前步骤提供操作建议与答疑。</CardDescription>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setWorkbenchMessages(workbenchMessages.slice(0, 1))}>
                    清除对话
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 p-4">
                <div className="max-h-[300px] space-y-3 overflow-y-auto pr-1">
                  {workbenchMessages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "rounded-lg px-4 py-3 text-sm leading-6",
                        message.role === "ai"
                          ? "border border-border-100 bg-bg-50 text-text-700"
                          : "ml-6 bg-primary text-white"
                      )}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>
                <Textarea
                  value={workbenchInput}
                  onChange={(event) => setWorkbenchInput(event.target.value)}
                  placeholder="输入问题，按发送获取 AI 建议"
                />
                <Button className="w-full" onClick={handleWorkbenchSend}>
                  发送
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b border-border-100">
                <div className="flex items-center gap-3">
                  <Brain className="h-5 w-5 text-primary" />
                  <div>
                    <CardTitle className="text-base">教师指导流程</CardTitle>
                    <CardDescription>7 步指导目标与 AI 教学建议。</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-4">
                <div className="space-y-2">
                  {teacherGuideSteps.map((step, index) => (
                    <div key={step} className="rounded-lg border border-border-100 bg-bg-50 px-4 py-3 text-sm text-text-700">
                      {index + 1}. {step}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickTeacherPrompts.map((prompt) => (
                    <Button key={prompt} size="sm" variant="outline" onClick={() => handleTeacherPrompt(prompt)}>
                      {prompt}
                    </Button>
                  ))}
                </div>
                <div className="max-h-[220px] space-y-3 overflow-y-auto pr-1">
                  {teacherMessages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "rounded-lg px-4 py-3 text-sm leading-6",
                        message.role === "ai"
                          ? "border border-border-100 bg-bg-50 text-text-700"
                          : "ml-6 bg-primary text-white"
                      )}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex-wrap justify-end gap-2">
                <Button variant="outline">保存草稿</Button>
                <Button variant="outline">添加复核记录</Button>
                <Button>完成本步骤指导</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  function renderProgressBoardContent() {
    const totalCount = visibleBoardRows.length
    const completedCount = visibleBoardRows.filter((row) => row.steps.every((step) => step.state === "completed")).length
    const attentionCount = visibleBoardRows.filter((row) => row.warning || row.steps.some((step) => step.state === "delayed")).length
    const averagePercent =
      totalCount > 0
        ? Math.round(visibleBoardRows.reduce((sum, row) => sum + getBoardRowProgressPercent(row.steps), 0) / totalCount)
        : 0

    return (
      <>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-text-500">查看维度：</span>
          <div className="inline-flex items-center gap-2 rounded-full border border-border-100 bg-bg-50 px-2 py-1">
            <button
              type="button"
              onClick={() => setBoardMode("student")}
              className={cn(
                "rounded-full px-3 py-1 text-sm",
                boardMode === "student" ? "bg-primary text-white" : "text-text-500"
              )}
            >
              个人视图
            </button>
            <button
              type="button"
              onClick={() => setBoardMode("group")}
              className={cn(
                "rounded-full px-3 py-1 text-sm",
                boardMode === "group" ? "bg-primary text-white" : "text-text-500"
              )}
            >
              小组视图
            </button>
          </div>
        </div>

        <div className="mb-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {(boardMode === "group"
            ? [
                { label: "总小组数", value: String(totalCount) },
                { label: "平均完成率", value: `${averagePercent}%` },
                { label: "已完成小组", value: String(completedCount) },
                { label: "需关注小组", value: String(attentionCount) },
              ]
            : [
                { label: "总人数", value: String(totalCount) },
                { label: "平均完成率", value: `${averagePercent}%` },
                { label: "已完成", value: String(completedCount) },
                { label: "需关注", value: String(attentionCount) },
              ]).map((item) => (
            <Card key={item.label}>
              <CardContent className="p-6">
                <p className="text-sm text-text-500">{item.label}</p>
                <p className="mt-3 text-3xl font-bold text-text-900">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-bg-50 text-left text-xs uppercase tracking-[0.16em] text-text-400">
                  <tr>
                    <th className="px-4 py-3">{boardMode === "group" ? "小组" : "学生"}</th>
                    {visibleBoardStepLabels.map((label) => (
                      <th key={`head-${label}`} className="px-4 py-3">
                        {label}
                      </th>
                    ))}
                    <th className="px-4 py-3">整体进度</th>
                    <th className="px-4 py-3 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-100 bg-card">
                  {visibleBoardRows.map((row) => (
                      <tr key={row.id} className={cn("hover:bg-bg-50", row.warning && "bg-rose-50")}>
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-semibold text-text-800">{row.label}</p>
                            <p className="mt-1 text-xs text-text-500">{row.leaderOrGroup}</p>
                          </div>
                        </td>
                        {visibleBoardStepLabels.map((label) => {
                          const step = row.steps.find((item) => item.label === label)
                          const stepId = getWorkbenchStepIdFromBoardLabel(label)
                          if (!step) {
                            return (
                              <td key={`${row.id}-${label}`} className="px-2 py-4">
                                <div className="rounded-md border border-border-100 bg-bg-50 px-2 py-2 text-center text-xs font-medium text-text-400">
                                  —
                                </div>
                              </td>
                            )
                          }
                          const checklist = stepId ? buildChecklistPreview(stepId, step.state) : []
                          const guideCount = checklist.length
                          const checkedCount = checklist.filter(Boolean).length
                          return (
                          <td key={`${row.id}-${label}`} className="px-2 py-4">
                            <div className={cn("rounded-md border px-2 py-2 text-center text-xs font-medium", stepStateClasses[step.state])}>
                              <div>
                                {step.state === "completed"
                                  ? "已完成"
                                  : step.state === "active"
                                    ? "待评分"
                                    : step.state === "delayed"
                                      ? "已超时"
                                      : "—"}
                              </div>
                              {guideCount > 0 ? (
                                <div className="mt-1 text-[10px] font-semibold text-text-500">
                                  {checkedCount}/{guideCount}
                                </div>
                              ) : null}
                            </div>
                          </td>
                          )
                        })}
                        <td className="px-4 py-4">
                          <div className="w-28">
                            <div className="mb-2 flex items-center justify-between text-xs">
                              <span className="text-text-400">进度</span>
                              <span className="font-semibold text-text-700">{getBoardRowProgressPercent(row.steps)}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-border-100">
                              <div className="h-2 rounded-full bg-primary" style={{ width: `${getBoardRowProgressPercent(row.steps)}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" onClick={() => setScoreRow(row)}>
                              评分
                            </Button>
                            <Button size="sm" variant="outline">
                              查看
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </>
    )
  }

  function renderTeacherView() {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="border-b border-border-100">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">TRAINING MANAGEMENT</p>
                <CardTitle className="mt-2 text-[28px] leading-tight">训练管理</CardTitle>
                <CardDescription className="mt-3 text-[13px] leading-6 text-text-500">
                  从工程地图视角查看各能力单元的训练进度，点击能力单元查看详细进度。
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={currentClass} onValueChange={(value) => setCurrentClass(value as (typeof classOptions)[number])}>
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
                  导出成绩
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-2 rounded-xl border border-border-100 bg-bg-50 p-2">
              {teacherTabOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTeacherTab(item.id)
                    if (item.id !== "tasks") setBoardVisible(false)
                  }}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                    teacherTab === item.id ? "bg-card text-text-900 shadow-sm" : "text-text-500 hover:bg-card/70"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {teacherTab === "overview" ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {overviewMetrics.map((metric, index) => (
                <Card key={metric.label}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-bg-50 text-lg">
                        {overviewMetricIcons[index] ?? "📌"}
                      </div>
                      <div>
                        <p className="text-sm text-text-500">{metric.label}</p>
                        <p className="mt-2 text-3xl font-bold text-text-900">{metric.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border-100">
                  <CardTitle>成绩等级分布图</CardTitle>
                  <CardDescription>按能力单元查看优秀/良好/及格/不及格占比。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <div className="flex flex-wrap gap-4 text-xs text-text-600">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-emerald-500" />
                      <span>优秀 ≥90</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      <span>良好 80-89</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-amber-400" />
                      <span>及格 60-79</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-rose-400" />
                      <span>不及格 &lt;60</span>
                    </div>
                  </div>
                  {overviewGradeRows.map((row) => (
                    <div key={row.unit} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-text-700">{row.unit}</span>
                        <span className="text-text-500">平均分 {row.avg}</span>
                      </div>
                      <div className="flex h-3 overflow-hidden rounded-full bg-border-100">
                        <div className={cn("bg-emerald-500", row.excellentClass)} />
                        <div className={cn("bg-primary", row.goodClass)} />
                        <div className={cn("bg-amber-400", row.passClass)} />
                        <div className={cn("bg-rose-400", row.failClass)} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="border-b border-border-100">
                  <CardTitle>任务状态分布图</CardTitle>
                  <CardDescription>查看能力单元下任务的完成、进行中与未开始分布。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <div className="flex flex-wrap gap-4 text-xs text-text-600">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-emerald-500" />
                      <span>已完成</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-blue-500" />
                      <span>进行中</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-text-300" />
                      <span>未开始</span>
                    </div>
                  </div>
                  {overviewTaskStatusRows.map((row) => (
                    <div key={row.unit} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-text-700">{row.unit}</span>
                        <span className="text-text-500">{row.count}</span>
                      </div>
                      <div className="flex h-3 overflow-hidden rounded-full bg-border-100">
                        <div className={cn("bg-emerald-500", row.completedClass)} />
                        <div className={cn("bg-blue-500", row.progressClass)} />
                        <div className={cn("bg-text-300", row.pendingClass)} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="border-b border-border-100">
                <CardTitle>能力单元汇总卡片</CardTitle>
                <CardDescription>支持展开子单元与任务项，联动课后管理和学生管理。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                {unitCardItems.map((unit) => {
                  const unitExpanded = expandedUnits.includes(unit.id)
                  const unitIconMap: Record<string, string> = {
                    "unit-plan": "📐",
                    "unit-site": "📍",
                    "unit-device": "🔧",
                    "unit-robot": "🤖",
                    "unit-maintain": "🛠️",
                    "unit-analysis": "📊"
                  }
                  return (
                    <div key={unit.id} className="rounded-xl border border-border-100 bg-bg-50">
                      <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-4">
                          <div className={cn("flex h-12 w-12 items-center justify-center rounded-full text-xl", unit.toneClass)}>
                            {unitIconMap[unit.id] || "📌"}
                          </div>
                          <div>
                            <p className="text-base font-semibold text-text-800">{unit.title}</p>
                            <p className="mt-1 text-sm text-text-500">{unit.meta}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge variant="secondary">完成率 {unit.rate}</Badge>
                          <Badge variant="outline">平均分 {unit.score}</Badge>
                          <Button size="sm" variant="outline" onClick={() => toggleUnit(unit.id)}>
                            {unitExpanded ? "收起" : "展开"}
                            <ChevronDown className={cn("ml-2 h-4 w-4 transition-transform", unitExpanded && "rotate-180")} />
                          </Button>
                        </div>
                      </div>
                      {unitExpanded ? (
                        <div className="space-y-3 border-t border-border-100 px-4 py-4">
                          {unit.subUnits.map((subUnit) => {
                            const subExpanded = expandedSubUnits.includes(subUnit.id)
                            return (
                              <div key={subUnit.id} className="rounded-lg border border-border-100 bg-card">
                                <div className="flex flex-col gap-3 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                                  <div>
                                    <p className="text-sm font-semibold text-text-800">{subUnit.title}</p>
                                    <p className="mt-1 text-xs text-text-500">{subUnit.meta}</p>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <Badge variant="secondary">{subUnit.stat}</Badge>
                                    <Badge variant="warning">{subUnit.warn}</Badge>
                                    <Button size="sm" variant="outline" onClick={() => toggleSubUnit(subUnit.id)}>
                                      展开任务
                                      <ChevronDown className={cn("ml-2 h-4 w-4 transition-transform", subExpanded && "rotate-180")} />
                                    </Button>
                                  </div>
                                </div>
                                {subExpanded ? (
                                  <div className="space-y-3 border-t border-border-100 px-4 py-4">
                                    {subUnit.tasks.map((task) => (
                                      <div key={task.id} className="flex flex-col gap-3 rounded-lg border border-border-100 bg-bg-50 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                                        <div>
                                          <p className="text-sm font-semibold text-text-800">{task.title}</p>
                                          <p className="mt-1 text-xs text-text-500">{task.meta}</p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                          <Badge>{task.status}</Badge>
                                          <Button size="sm" variant="outline" onClick={() => handleOpenTaskManagement(task.title)}>
                                            课后管理
                                          </Button>
                                          <Button size="sm" variant="outline" onClick={() => setTeacherTab("students")}>
                                            学生管理
                                          </Button>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : null}
                              </div>
                            )
                          })}
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        ) : null}

        {teacherTab === "tasks" ? (
          <div className="space-y-6">
            {!boardVisible ? (
              <Card>
                <CardHeader className="border-b border-border-100">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">TRAINING TASKS</p>
                      <CardTitle className="mt-2">实训任务列表</CardTitle>
                      <CardDescription>按能力单元、状态和班级筛选训练任务，进入进度看板后可继续评分。</CardDescription>
                    </div>
                    <span className="text-sm text-text-500">共 {taskItems.length} 条</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <div className="space-y-3">
                    <div className="grid gap-3 md:grid-cols-4">
                      <Select defaultValue="全部能力单元">
                        <SelectTrigger>
                          <SelectValue placeholder="全部能力单元" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="全部能力单元">全部能力单元</SelectItem>
                        {taskFilterOptions.slice(1).map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                        </SelectContent>
                      </Select>
                      <Select defaultValue="全部状态">
                        <SelectTrigger>
                          <SelectValue placeholder="全部状态" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="全部状态">全部状态</SelectItem>
                          <SelectItem value="未开始">未开始</SelectItem>
                          <SelectItem value="进行中">进行中</SelectItem>
                          <SelectItem value="已完成">已完成</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select defaultValue="全部班级">
                        <SelectTrigger>
                          <SelectValue placeholder="全部班级" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="全部班级">全部班级</SelectItem>
                        {classOptions.slice(1).map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                        </SelectContent>
                      </Select>
                      <Input placeholder="搜索任务名称..." />
                    </div>
                    <div className="flex justify-end">
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        新建任务
                      </Button>
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-border-100">
                    <table className="min-w-full text-sm">
                      <thead className="bg-bg-50 text-left text-xs uppercase tracking-[0.16em] text-text-400">
                        <tr>
                          <th className="px-4 py-3">任务名称</th>
                          <th className="px-4 py-3">能力单元</th>
                          <th className="px-4 py-3">状态</th>
                          <th className="px-4 py-3">班级</th>
                          <th className="px-4 py-3">完成/总人数</th>
                          <th className="px-4 py-3">平均分</th>
                          <th className="px-4 py-3 text-right">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-100 bg-card">
                        {taskItems.slice(0, 8).map((task, index) => (
                          <tr key={task.id} className="hover:bg-bg-50">
                            <td className="px-4 py-4 font-semibold text-text-800">{task.title}</td>
                            <td className="px-4 py-4 text-text-500">{task.unit}</td>
                            <td className="px-4 py-4">
                              <Badge variant={task.status === "已完成" ? "success" : task.status === "进行中" ? "warning" : "secondary"}>
                                {task.status}
                              </Badge>
                            </td>
                            <td className="px-4 py-4 text-text-500">物流工程2301班</td>
                            <td className="px-4 py-4 text-text-500">{12 + index}/{32}</td>
                            <td className="px-4 py-4 text-text-500">{80 + (index % 6)}</td>
                            <td className="px-4 py-4">
                              <div className="flex justify-end gap-2">
                                <Button size="sm" variant="outline" onClick={() => setBoardVisible(true)}>
                                  📋 进度管理
                                </Button>
                                <Button size="sm" variant="outline">
                                  ⋯
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
                <CardFooter className="justify-between">
                  <span className="text-sm text-text-500">共 16 条记录</span>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      ‹
                    </Button>
                    <Button size="sm" variant="secondary">
                      1
                    </Button>
                    <Button size="sm" variant="outline">
                      2
                    </Button>
                    <Button size="sm" variant="outline">
                      3
                    </Button>
                    <Button size="sm" variant="outline">
                      ›
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ) : (
              <div className="space-y-6">
                <Card>
                  <CardHeader className="border-b border-border-100">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex flex-wrap items-center gap-3">
                        <Button variant="ghost" onClick={() => setBoardVisible(false)}>
                          <ChevronLeft className="mr-2 h-4 w-4" />
                          返回任务列表
                        </Button>
                        <div>
                          <CardTitle>AGV 入库作业场景部署与调试</CardTitle>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <Badge>设备装调</Badge>
                            <Badge variant="outline">物流工程2301班</Badge>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        导出进度
                      </Button>
                    </div>
                  </CardHeader>
                </Card>

                {renderProgressBoardContent()}
              </div>
            )}
          </div>
        ) : null}

        {teacherTab === "students" ? (
          <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
            <Card className="xl:sticky xl:top-24">
              <CardHeader className="border-b border-border-100">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">班级管理</CardTitle>
                  <Button size="icon" variant="outline" onClick={handleAddClass}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-4">
                {classRecordsState.map((item) => {
                  const expanded = expandedClassIds.includes(item.id)
                  const active = activeClassId === item.id
                  return (
                    <div key={item.id} className="rounded-xl border border-border-100 bg-bg-50">
                      <div className="flex items-center gap-2 px-3 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedClassIds((prev) =>
                              prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                            )
                          }
                          className="grid h-8 w-8 place-items-center rounded-md border border-border-100 bg-card text-text-500 hover:text-text-700"
                        >
                          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveClassId(item.id)
                            setActiveGroup("全部学员")
                            setExpandedClassIds((prev) => [...new Set([...prev, item.id])])
                          }}
                          className={cn(
                            "flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-left",
                            active ? "bg-card text-primary shadow-sm" : "text-text-700 hover:bg-card/70"
                          )}
                        >
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-card text-sm">🏫</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{item.name}</span>
                            <span className="mt-1 block text-xs text-text-500">{item.students.length} 人</span>
                          </span>
                        </button>
                        <Button size="icon" variant="ghost" onClick={() => setPendingDeleteClassId(item.id)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      {expanded ? (
                        <div className="space-y-2 border-t border-border-100 px-4 py-4">
                          <div className="flex items-center justify-between text-xs text-text-400">
                            <span>分组</span>
                            <Button size="icon" variant="ghost" onClick={() => handleAddGroup(item.id)}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="space-y-2">
                            {item.groups.map((group) => {
                              const groupCount =
                                group === "全部学员" ? item.students.length : item.students.filter((student) => student.group === group).length
                              const groupActive = active && activeGroup === group
                              return (
                                <div
                                  key={`${item.id}-${group}`}
                                  className={cn(
                                    "flex items-center justify-between rounded-lg border border-border-100 bg-card px-3 py-3",
                                    groupActive && "border-primary/40"
                                  )}
                                >
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveClassId(item.id)
                                      setActiveGroup(group)
                                    }}
                                    className={cn(
                                      "flex min-w-0 flex-1 items-center gap-2 text-left",
                                      groupActive ? "font-semibold text-primary" : "text-text-600"
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "h-2 w-2 rounded-full",
                                        group === "全部学员" ? "bg-primary" : "bg-text-300"
                                      )}
                                    />
                                    <span className="truncate text-sm">{group}</span>
                                  </button>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold text-text-500">{groupCount}</span>
                                    {group !== "全部学员" ? (
                                      <Button size="icon" variant="ghost" onClick={() => handleRemoveGroup(item.id, group)}>
                                        <X className="h-4 w-4" />
                                      </Button>
                                    ) : null}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b border-border-100">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <CardTitle>学员表格</CardTitle>
                    <CardDescription>当前班级：{activeClassRecord.name} · 当前分组：{activeGroup}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="flex flex-col gap-3 rounded-lg border border-border-100 bg-bg-50 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap items-center gap-3">
                    <Input
                      value={studentSearch}
                      onChange={(event) => setStudentSearch(event.target.value)}
                      placeholder="搜索学生姓名、账号或学号"
                      className="h-9 w-[min(420px,100%)]"
                    />
                    <span className="text-sm text-text-500">共 {activeClassRecord.students.length} 名学员</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative" data-student-import="root">
                      <Button
                        size="sm"
                        onClick={() => setStudentImportMenuOpen((prev) => !prev)}
                        className="h-9"
                      >
                        学员导入
                        <ChevronDown className="ml-2 h-4 w-4" />
                      </Button>
                      {studentImportMenuOpen ? (
                        <div className="absolute right-0 top-[calc(100%+8px)] z-20 w-40 overflow-hidden rounded-lg border border-border-100 bg-card shadow-lg">
                          <button
                            type="button"
                            onClick={() => setStudentImportMenuOpen(false)}
                            className="w-full px-4 py-2 text-left text-sm text-text-700 hover:bg-bg-50"
                          >
                            批量导入
                          </button>
                          <button
                            type="button"
                            onClick={() => setStudentImportMenuOpen(false)}
                            className="w-full px-4 py-2 text-left text-sm text-text-700 hover:bg-bg-50"
                          >
                            其他任务导入
                          </button>
                        </div>
                      ) : null}
                    </div>
                    <Button size="sm" variant="outline" className="h-9" onClick={() => handleExportStudents()}>
                      学员导出
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9"
                      disabled={selectedStudentIds.length === 0}
                      onClick={() => handleOpenMoveStudents(selectedStudentIds)}
                    >
                      批量移动
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9"
                      disabled={selectedStudentIds.length === 0}
                      onClick={() => handleExportStudents(selectedStudentIds)}
                    >
                      批量导出
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-border-100">
                  <table className="min-w-full text-sm">
                    <thead className="bg-bg-50 text-left text-xs uppercase tracking-[0.16em] text-text-400">
                      <tr>
                        <th className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={activeStudents.length > 0 && selectedStudentIds.length === activeStudents.length}
                            onChange={(event) => handleSelectAllStudents(event.target.checked)}
                          />
                        </th>
                        <th className="px-4 py-3">姓名</th>
                        <th className="px-4 py-3">账号</th>
                        <th className="px-4 py-3">学号</th>
                        <th className="px-4 py-3">身份</th>
                        <th className="px-4 py-3">所在分组</th>
                        <th className="px-4 py-3">加入时间</th>
                        <th className="px-4 py-3 text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-100 bg-card">
                      {activeStudents.map((student) => (
                        <tr key={student.id} className="hover:bg-bg-50">
                          <td className="px-4 py-4">
                            <input
                              type="checkbox"
                              checked={selectedStudentIds.includes(student.id)}
                              onChange={(event) => handleToggleStudent(student.id, event.target.checked)}
                            />
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-primary-50 text-primary-700">
                                  {student.name.slice(0, 1)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-semibold text-text-800">{student.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-text-500">{student.account}</td>
                          <td className="px-4 py-4 text-text-500">{student.studentId}</td>
                          <td className="px-4 py-4">
                            <Badge variant={student.role === "组长" ? "default" : "outline"}>{student.role}</Badge>
                          </td>
                          <td className="px-4 py-4 text-text-500">{student.group}</td>
                          <td className="px-4 py-4 text-text-500">{student.joined}</td>
                          <td className="px-4 py-4">
                            <div className="flex flex-wrap justify-end gap-3">
                              <button
                                type="button"
                                disabled={student.role !== "组长"}
                                onClick={() => handleCancelLeader(student.id)}
                                className="text-xs font-semibold text-primary hover:text-primary-700 disabled:text-text-300 disabled:hover:text-text-300"
                              >
                                取消组长
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenMoveStudents([student.id])}
                                className="text-xs font-semibold text-primary hover:text-primary-700"
                              >
                                移动分组
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingRemoveStudentId(student.id)}
                                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                              >
                                移除课堂
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenEditStudent(student)}
                                className="text-xs font-semibold text-primary hover:text-primary-700"
                              >
                                编辑
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
              <CardFooter className="justify-between">
                <span className="text-sm text-text-500">已选中 {selectedStudentIds.length} 名学员</span>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    ‹
                  </Button>
                  <Button size="sm" variant="secondary">
                    1
                  </Button>
                  <Button size="sm" variant="outline">
                    2
                  </Button>
                  <Button size="sm" variant="outline">
                    ›
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        ) : null}
      </div>
    )
  }

  function renderEnterpriseView() {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="border-b border-border-100">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">企业中心</p>
                <CardTitle className="mt-2">企业需求与人才对接闭环</CardTitle>
                <CardDescription>企业发布岗位需求，平台拆解能力单元，学生训练结果回传并匹配招聘计划。</CardDescription>
              </div>
              <Select defaultValue="京东物流 · 上海">
                <SelectTrigger className="w-[220px]">
                  <SelectValue placeholder="请选择企业" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="京东物流 · 上海">京东物流 · 上海</SelectItem>
                  <SelectItem value="顺丰科技 · 深圳">顺丰科技 · 深圳</SelectItem>
                  <SelectItem value="菜鸟网络 · 杭州">菜鸟网络 · 杭州</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "在招岗位", value: "12" },
              { label: "累计入职", value: "28" },
              { label: "在训学员", value: "42" },
              { label: "能力缺口", value: "3" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-border-100 bg-bg-50 p-5">
                <p className="text-sm text-text-500">{item.label}</p>
                <p className="mt-3 text-3xl font-bold text-text-900">{item.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border-100">
            <CardTitle>在招岗位与训练覆盖</CardTitle>
            <CardDescription>查看岗位覆盖率、匹配人数和能力缺口反馈入口。</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <table className="min-w-full text-sm">
              <thead className="bg-bg-50 text-left text-xs uppercase tracking-[0.16em] text-text-400">
                <tr>
                  <th className="px-4 py-3">岗位名称</th>
                  <th className="px-4 py-3">地点</th>
                  <th className="px-4 py-3">薪资</th>
                  <th className="px-4 py-3">标签</th>
                  <th className="px-4 py-3">训练覆盖</th>
                  <th className="px-4 py-3">已匹配</th>
                  <th className="px-4 py-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-100 bg-card">
                {enterpriseJobs.map((job) => (
                  <tr key={job.id} className={cn("hover:bg-bg-50", job.id === "job-c" && "bg-amber-50")}>
                    <td className="px-4 py-4 font-semibold text-text-800">{job.name}</td>
                    <td className="px-4 py-4 text-text-500">{job.city}</td>
                    <td className="px-4 py-4 text-text-500">{job.salary}</td>
                    <td className="px-4 py-4">
                      <Badge className={job.tagClass}>{job.tag}</Badge>
                    </td>
                    <td className="px-4 py-4 text-text-500">{job.coverage}</td>
                    <td className="px-4 py-4 text-text-500">{job.match}</td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline">
                          反馈给平台
                        </Button>
                        <Button size="sm">查看详情</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader className="border-b border-border-100">
              <CardTitle>学员学情与人才匹配</CardTitle>
              <CardDescription>查看企业岗位与学生能力匹配度，并对停滞学员发出预警。</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 p-6 md:grid-cols-2">
              {enterpriseStudents.map((student) => (
                <div key={student.id} className="rounded-xl border border-border-100 bg-bg-50 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary-50 text-primary-700">
                          {student.name.slice(0, 1)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-text-800">{student.name}</p>
                        <p className="text-sm text-text-500">{student.school}</p>
                      </div>
                    </div>
                    <Badge className={enterpriseStatusClassMap[student.status]}>{student.status}</Badge>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-sm text-text-500">{student.role}</p>
                      <p className={cn("mt-1 text-2xl font-bold", matchToneClassMap[student.matchTone])}>
                        {student.match}
                      </p>
                    </div>
                    <span className="text-xs text-text-400">匹配度</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {student.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1 flex items-center justify-between text-xs text-text-500">
                          <span>{skill.name}</span>
                        </div>
                        <div className="h-2 rounded-full bg-border-100">
                          <div className={cn("h-2 rounded-full bg-primary", skill.widthClass)} />
                        </div>
                      </div>
                    ))}
                  </div>
                  {student.warn ? <p className="mt-4 text-xs text-rose-600">{student.warn}</p> : null}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-border-100">
              <CardTitle>代培养与招聘计划</CardTitle>
              <CardDescription>展示企业定向班与招聘会的筹备、执行和确认状态。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              {enterprisePlans.map((plan) => (
                <div key={plan.id} className="rounded-xl border border-border-100 bg-bg-50 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-text-800">{plan.title}</p>
                      <p className="mt-1 text-sm text-text-500">{plan.meta}</p>
                    </div>
                    <Badge>{plan.status}</Badge>
                  </div>
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-text-500">
                      <span>当前进度</span>
                      <span>{plan.progress}</span>
                    </div>
                    <div className="h-2 rounded-full bg-border-100">
                      <div className={cn("h-2 rounded-full bg-primary", plan.progressClass)} />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  function renderProfileView() {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="border-b border-border-100">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">CAPABILITY PORTRAIT</p>
                <CardTitle className="mt-2 text-[28px] leading-tight">学生岗位适配度分析</CardTitle>
                <CardDescription className="mt-3 text-[13px] leading-6 text-text-500">
                  查看全体学生的岗位适配度分布，点击学生查看详细能力画像。
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={currentClass} onValueChange={(value) => setCurrentClass(value as (typeof classOptions)[number])}>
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
                <Select value={profileCareerName} onValueChange={setProfileCareerName}>
                  <SelectTrigger className="w-[220px]">
                    <SelectValue placeholder="请选择岗位" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="智能物流设备实施工程师">智能物流设备实施工程师</SelectItem>
                    <SelectItem value="物流机器人装调工程师">物流机器人装调工程师</SelectItem>
                    <SelectItem value="智慧仓规划助理工程师">智慧仓规划助理工程师</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleExportProfile}>
                  导出能力档案
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "班级平均适配度", value: profileSummary.overall, desc: "较上月 +4.2%" },
            { label: "优秀学生", value: profileSummary.excellent, desc: "适配度 ≥85%" },
            { label: "待提升学生", value: profileSummary.pending, desc: "适配度 <60%" },
            { label: "总体学生数", value: profileSummary.total, desc: currentClass },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-border-100 bg-card px-5 py-4">
              <span className="text-sm text-text-500">{item.label}</span>
              <div className="mt-2 text-3xl font-bold text-text-900">{item.value}</div>
              <small className="mt-2 block text-xs text-text-400">{item.desc}</small>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Card>
            <CardHeader className="border-b border-border-100">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">MATCHING DISTRIBUTION</p>
                  <CardTitle className="mt-2 text-base">学生岗位适配度分布</CardTitle>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-text-500">
                  <span className="inline-flex items-center gap-2">
                    <i className="h-2.5 w-2.5 rounded-full bg-primary" />
                    高适配
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="h-2.5 w-2.5 rounded-full bg-warning" />
                    中等
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                    待提升
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative h-[420px] overflow-hidden rounded-xl border border-border-100 bg-bg-50">
                <div className="absolute inset-x-10 bottom-12 top-8">
                  {[
                    { label: "100", top: "top-[0%]" },
                    { label: "80", top: "top-[20%]" },
                    { label: "60", top: "top-[40%]" },
                    { label: "40", top: "top-[60%]" },
                    { label: "20", top: "top-[80%]" },
                  ].map((row) => (
                    <div key={row.label} className={cn("absolute left-0 right-0", row.top)}>
                      <div className="absolute -left-8 top-1/2 -translate-y-1/2 text-xs text-text-400">{row.label}</div>
                      <div className="h-px w-full bg-border-100" />
                    </div>
                  ))}

                  <div className="absolute inset-0">
                    {scatterPoints.map((point) => (
                      <button
                        key={point.id}
                        type="button"
                        onClick={() => {
                          setSelectedProfileId(point.id)
                          setProfileModalOpen(true)
                        }}
                        className={cn("group absolute -translate-x-1/2 -translate-y-1/2", point.leftClass, point.topClass)}
                      >
                        <div
                          className={cn(
                            "grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white shadow-sm",
                            scatterToneClassMap[point.level]
                          )}
                        >
                          {point.name.slice(0, 1)}
                        </div>
                        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-md bg-text-900 px-3 py-2 text-xs text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                          {point.name} · 适配度 {point.match}% · 训练进度 {point.progress}%
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-x-10 bottom-6 flex items-center justify-between text-xs text-text-400">
                  <span>0</span>
                  <span>20</span>
                  <span>40</span>
                  <span>60</span>
                  <span>80</span>
                  <span>100</span>
                </div>
                <div className="absolute bottom-2 left-0 right-0 flex items-center justify-between px-10 text-xs text-text-400">
                  <span className="text-text-400">训练进度</span>
                  <span className="text-text-400">岗位适配度</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader className="border-b border-border-100">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">POSITION STANDARD</p>
                  <CardTitle className="mt-2 text-base">{profileCareerName}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <p className="text-sm text-text-500">能力标准 · 全体学生在该岗位各能力单元的平均适配情况</p>
                <div className="rounded-xl border border-border-100 bg-bg-50 p-5 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">OVERALL MATCH</p>
                  <p className="mt-3 text-5xl font-bold text-text-900">
                    {profileSummary.overall.replace("%", "")}
                    <span className="text-2xl font-semibold text-text-500">%</span>
                  </p>
                  <p className="mt-2 text-sm text-text-500">班级整体适配度</p>
                </div>
                <div className="space-y-4">
                  {positionCaps.map((cap) => (
                    <div key={cap.name} className="flex items-center gap-3">
                      <div className="w-20 text-sm font-semibold text-text-800">{cap.name}</div>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-border-100">
                        <div className={cn("h-2 rounded-full bg-primary", cap.widthClass)} />
                      </div>
                      <div className="w-12 text-right text-sm text-text-600">{cap.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b border-border-100">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">TALENT POOL</p>
                    <CardTitle className="mt-2 text-base">学生人才库</CardTitle>
                  </div>
                  <span className="text-sm text-text-500">{filteredTalentPoints.length} 名学生</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
                  <Select value={talentCareerFilter} onValueChange={setTalentCareerFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="全部岗位" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="全部岗位">全部岗位</SelectItem>
                      <SelectItem value="智能物流设备实施工程师">智能物流设备实施工程师</SelectItem>
                      <SelectItem value="物流机器人装调工程师">物流机器人装调工程师</SelectItem>
                      <SelectItem value="智慧仓规划助理工程师">智慧仓规划助理工程师</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input value={talentKeyword} onChange={(event) => setTalentKeyword(event.target.value)} placeholder="搜索姓名..." />
                </div>

                <div className="space-y-3">
                  {filteredTalentPoints.map((point) => (
                    <div key={point.id} className="rounded-xl border border-border-100 bg-bg-50 p-4">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex min-w-0 items-start gap-4">
                          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card text-sm font-semibold text-text-700">
                            {point.name.slice(0, 1)}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-text-800">{point.name}</p>
                            <p className="mt-1 text-xs text-text-500">
                              学号 {point.studentId} · {point.group} · 最后训练 {point.lastTrained}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2 text-xs text-text-600">
                              {point.skills.map((skill) => (
                                <span key={`${point.id}-${skill.name}`}>{skill.name} {skill.value}%</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4 lg:justify-end">
                          <div className="text-right">
                            <p className={cn("text-2xl font-bold", matchToneClassMap[point.level])}>{point.match}%</p>
                            <p className="text-xs text-text-400">匹配度</p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedProfileId(point.id)
                              setProfileModalOpen(true)
                            }}
                          >
                            查看画像
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <Layout
        currentView={currentView}
        breadcrumb={pageNames[currentView]}
        navItems={sidebarNavItems}
        onNavigate={(view) => handleNavigate(view as AppView)}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
        floatingAssistant={
          <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
            {floatingOpen ? (
              <div className="w-[320px] rounded-2xl border border-border-100 bg-card shadow-xl">
                <div className="flex items-center justify-between border-b border-border-100 px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-800">小风 Windy</p>
                      <p className="text-xs text-text-500">全局 AI 悬浮助手</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setFloatingOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="max-h-[320px] space-y-3 overflow-y-auto px-4 py-4">
                  {floatingMessages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "rounded-lg px-4 py-3 text-sm leading-6",
                        message.role === "ai"
                          ? "border border-border-100 bg-bg-50 text-text-700"
                          : "ml-6 bg-primary text-white"
                      )}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>
                <div className="border-t border-border-100 px-4 py-4">
                  <div className="flex gap-2">
                    <Input
                      value={floatingInput}
                      onChange={(event) => setFloatingInput(event.target.value)}
                      placeholder="问我班级学情、推荐任务..."
                    />
                    <Button size="icon" onClick={handleFloatingSend}>
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => setFloatingOpen((prev) => !prev)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-primary transition-transform hover:scale-105"
            >
              <Bot className="h-6 w-6" />
            </button>
          </div>
        }
      >
        <Outlet
          context={{
            currentClass,
            currentCareer,
            dashboardData,
            showInsight,
            handleNavigate,
            setCurrentClass: (value: string) => setCurrentClass(value as (typeof classOptions)[number]),
            setCurrentCareer,
            setShowInsight,
            renderTasksPage: renderTasksView,
            renderWorkbenchPage: renderWorkbenchView,
            renderTeacherPage: renderTeacherView,
            renderEnterprisePage: renderEnterpriseView,
            renderProfilePage: renderProfileView,
          }}
        />
      </Layout>

      <AlertDialog open={Boolean(scoreRow)} onOpenChange={(open) => (!open ? setScoreRow(null) : null)}>
        <AlertDialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <button 
            type="button"
            className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
            onClick={() => setScoreRow(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <AlertDialogHeader>
            <AlertDialogTitle>评分 · {scoreRow?.label}</AlertDialogTitle>
            <AlertDialogDescription>
              当前评分对象为 {scoreRow?.leaderOrGroup}，当前待评分步骤为 {currentScoreWorkbenchStep?.title ?? currentScoreStep?.label ?? "当前步骤"}。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4">
            {scoreRow?.steps.map((step, stepIndex) => {
              const isCurrent = step === currentScoreStep
              const stepId = getWorkbenchStepIdFromBoardLabel(step.label)
              const workbenchStep = stepId ? workbenchSteps.find((ws) => ws.id === stepId) ?? null : null
              const attachments = stepId ? (stepUploads[stepId] ?? []).filter((item) => item.status !== "uploading") : []
              const imageCount = attachments.filter((file) => getAttachmentKind(file) === "image").length
              const videoCount = attachments.filter((file) => getAttachmentKind(file) === "video").length
              const fileCount = Math.max(0, attachments.length - imageCount - videoCount)
              const issue = stepId ? stepIssues[stepId] ?? null : null
              const checklist = stepId ? buildChecklistPreview(stepId, step.state) : []
              
              return (
                <div
                  key={stepIndex}
                  ref={isCurrent ? currentStepRef : undefined}
                  className={cn(
                    "rounded-lg border p-4 transition-all",
                    isCurrent 
                      ? "border-amber-300 bg-amber-50 ring-2 ring-amber-200" 
                      : step.state === "completed" 
                        ? "border-emerald-200 bg-emerald-50 opacity-90"
                        : "border-border-100 bg-bg-50 opacity-80"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-2 py-1 rounded-md text-xs font-medium",
                          step.state === "completed" 
                            ? "bg-emerald-100 text-emerald-700"
                            : step.state === "active" 
                              ? "bg-amber-100 text-amber-700"
                              : step.state === "delayed"
                                ? "bg-rose-100 text-rose-700"
                                : "bg-gray-100 text-gray-700"
                        )}>
                          {step.state === "completed" 
                            ? "已完成" 
                            : step.state === "active" 
                              ? "当前待评分" 
                              : step.state === "delayed" 
                                ? (issue ? "遇到问题" : "已超时") 
                                : "未开始"}
                        </span>
                        {isCurrent && <Badge variant="secondary">当前步骤</Badge>}
                      </div>
                      <p className="mt-2 font-semibold text-text-800">
                        {workbenchStep?.title ?? `步骤 ${step.label}`}
                      </p>
                      <p className="mt-1 text-xs text-text-500">
                        {workbenchStep?.subtitle ?? "请围绕当前步骤的提交内容进行评分与评价。"}
                      </p>
                    </div>
                    {attachments.length > 0 ? (
                      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 text-[11px] font-semibold text-text-500">
                        {imageCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded bg-white/60 px-2 py-1">
                            <FileImage className="h-3.5 w-3.5" />
                            {imageCount}
                          </span>
                        ) : null}
                        {videoCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded bg-white/60 px-2 py-1">
                            <FileVideo className="h-3.5 w-3.5" />
                            {videoCount}
                          </span>
                        ) : null}
                        {fileCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded bg-white/60 px-2 py-1">
                            <FileText className="h-3.5 w-3.5" />
                            {fileCount}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                  
                  {isCurrent && (
                    <>
                      {issue ? (
                        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="mt-0.5 h-4 w-4" />
                            <div className="flex-1">
                              <p className="font-semibold">学生标记遇到问题</p>
                              <p className="mt-1 text-xs text-rose-700/90">{issue.reason}</p>
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {workbenchStep?.guide?.length ? (
                        <div className="mt-4 border-t border-amber-200 pt-3">
                          <p className="mb-2 text-xs font-semibold text-text-600">本步骤任务要求完成情况：</p>
                          <div className="space-y-2">
                            {workbenchStep.guide.map((item, index) => {
                              const checked = checklist[index] ?? false
                              return (
                                <div
                                  key={`${stepId}-guide-${index}`}
                                  className={cn(
                                    "flex items-start gap-3 rounded-lg border border-border-100 bg-white px-3 py-2 text-xs leading-5 text-text-700",
                                    checked && "text-text-400 line-through"
                                  )}
                                >
                                  <Checkbox checked={checked} disabled className="mt-0.5" />
                                  <span className="flex-1">{item}</span>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ) : null}
                      {attachments.length > 0 ? (
                        <div className="mt-4 border-t border-amber-200 pt-3">
                          <p className="mb-2 text-xs font-semibold text-text-600">学生提交的附件：</p>
                          <div className="space-y-3">
                            {attachments.map((file, idx) => {
                              const kind = getAttachmentKind(file)
                              const icon = kind === "image" ? "📷" : kind === "video" ? "🎥" : kind === "pdf" ? "📑" : "📄"
                              return (
                                <div
                                  key={idx}
                                  className="flex items-center gap-4 rounded-lg border border-border-100 bg-white px-4 py-3"
                                >
                                  <span className="text-xl">{icon}</span>
                                  <div className="flex-1">
                                    <p className="text-sm font-semibold text-text-800">{file.name}</p>
                                    <p className="text-xs text-text-500">
                                      {formatFileSize(file.size)} · 已上传
                                    </p>
                                  </div>
                                  <span className="text-emerald-600 font-semibold text-lg">✓</span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleOpenAttachment(file)}
                                  >
                                    查看
                                  </Button>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 border-t border-amber-200 pt-3 text-xs text-text-500">当前步骤暂未提交附件。</div>
                      )}
                      
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={scoreValue}
                          onChange={(event) => setScoreValue(event.target.value)}
                          placeholder="评分（0-100）"
                        />
                        <Textarea
                          value={scoreComment}
                          onChange={(event) => setScoreComment(event.target.value)}
                          placeholder="评语（可选）"
                          rows={2}
                        />
                      </div>
                      
                      <div className="mt-4 flex justify-end">
                        <Button onClick={handleScoreSubmit}>提交评分</Button>
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {issueModalOpen ? (
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setIssueModalOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 z-[60] w-[min(640px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-200 bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => setIssueModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="pr-8">
              <h2 className="text-lg font-semibold text-text-800">遇到问题</h2>
              <p className="mt-2 text-sm text-text-500">请描述卡点/异常原因，老师将看到该记录，且你可继续后续步骤。</p>
            </div>
            <div className="mt-5 space-y-4">
              <Textarea
                value={issueDraftReason}
                onChange={(event) => setIssueDraftReason(event.target.value)}
                placeholder="例如：现场缺少充电站电源接口，无法完成部署..."
                rows={4}
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIssueModalOpen(false)}>
                  取消
                </Button>
                <Button
                  className="bg-rose-600 text-white hover:bg-rose-700 hover:shadow-none"
                  disabled={!issueDraftReason.trim()}
                  onClick={handleConfirmIssue}
                >
                  标记并继续
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {attachmentViewerOpen && attachmentViewerFile ? (
        <div
          className="fixed inset-0 z-[100] bg-black/20"
          onClick={() => {
            setAttachmentViewerOpen(false)
            setAttachmentViewerFile(null)
          }}
        >
          <div
            className="fixed left-1/2 top-1/2 z-[110] flex max-h-[90vh] w-[min(960px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 flex-col rounded-lg border border-border-200 bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => {
                setAttachmentViewerOpen(false)
                setAttachmentViewerFile(null)
              }}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-col gap-3 pr-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-text-800">附件预览</h2>
                <p className="mt-2 truncate text-sm text-text-500">{attachmentViewerFile.name}</p>
              </div>
              <div className="flex items-center gap-2">
                {attachmentViewerFile.url ? (
                  <a
                    className="inline-flex h-10 items-center justify-center rounded-md border border-border-200 bg-background px-5 py-2 text-sm font-semibold text-text-700 transition-all duration-250 ease-in-out hover:border-primary hover:bg-primary-50 hover:text-primary"
                    href={attachmentViewerFile.url}
                    download={attachmentViewerFile.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    下载
                  </a>
                ) : null}
                <Button
                  variant="outline"
                  onClick={() => {
                    setAttachmentViewerOpen(false)
                    setAttachmentViewerFile(null)
                  }}
                >
                  关闭
                </Button>
              </div>
            </div>
            <div className="mt-5 min-h-0 flex-1 overflow-auto rounded-lg border border-border-100 bg-bg-50 p-4">
              {!attachmentViewerFile.url ? (
                <div className="text-sm text-text-500">该附件暂无可预览地址（演示数据）。</div>
              ) : getAttachmentKind(attachmentViewerFile) === "image" ? (
                <img src={attachmentViewerFile.url} alt={attachmentViewerFile.name} className="mx-auto max-h-[70vh] w-auto rounded-md" />
              ) : getAttachmentKind(attachmentViewerFile) === "video" ? (
                <video src={attachmentViewerFile.url} controls className="mx-auto w-full max-w-4xl rounded-md" />
              ) : getAttachmentKind(attachmentViewerFile) === "pdf" ? (
                <iframe title={attachmentViewerFile.name} src={attachmentViewerFile.url} className="h-[70vh] w-full rounded-md border border-border-100 bg-white" />
              ) : (
                <div className="text-sm text-text-500">
                  当前类型暂不支持在线预览，请点击右上角下载查看。
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <AlertDialog open={profileModalOpen} onOpenChange={setProfileModalOpen}>
        <AlertDialogContent className="max-w-3xl">
          <button 
            type="button"
            className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
            onClick={() => setProfileModalOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
          <AlertDialogHeader>
            <AlertDialogTitle>{selectedProfile.name} · 学生画像</AlertDialogTitle>
            <AlertDialogDescription>
              物流工程 2301 班 · {selectedProfile.group} · 岗位适配度 {selectedProfile.match}%
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div className="rounded-xl border border-border-100 bg-bg-50 p-5 text-center">
              <Avatar className="mx-auto h-20 w-20">
                <AvatarFallback className="bg-primary-50 text-2xl text-primary-700">
                  {selectedProfile.name.slice(0, 1)}
                </AvatarFallback>
              </Avatar>
              <p className="mt-4 text-xl font-semibold text-text-900">{selectedProfile.name}</p>
              <p className="mt-2 text-sm text-text-500">训练进度 {selectedProfile.progress}%</p>
              <p className={cn("mt-4 text-4xl font-bold", matchToneClassMap[selectedProfile.level])}>
                {selectedProfile.match}%
              </p>
              <p className="mt-1 text-sm text-text-500">岗位适配度</p>
            </div>
            <div className="space-y-4">
              {positionCaps.map((cap) => (
                <div key={cap.name} className="space-y-2 rounded-lg border border-border-100 bg-bg-50 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-text-700">{cap.name}</span>
                    <span className="text-text-500">{cap.value}</span>
                  </div>
                  <Progress
                    value={Number(cap.value.replace("%", ""))}
                    variant={progressVariantMap[selectedProfile.level]}
                    size="sm"
                  />
                </div>
              ))}
              <div className="rounded-lg border border-border-100 bg-bg-50 p-4">
                <p className="text-sm font-semibold text-text-800">最近训练任务</p>
                <div className="mt-3 space-y-2">
                  {taskItems.slice(0, 3).map((task) => (
                    <div key={`profile-${task.id}`} className="rounded-md border border-border-100 bg-card px-3 py-3 text-sm text-text-600">
                      {task.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <AlertDialogFooter className="hidden">
            <AlertDialogCancel>关闭</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {progressModalOpen ? (
        <div
          className="fixed inset-0 z-[90] bg-black/20"
          onClick={() => setProgressModalOpen(false)}
        >
          <div
            className="fixed left-1/2 top-1/2 z-[100] flex max-h-[90vh] w-[min(1280px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 flex-col rounded-lg border border-border-200 bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => setProgressModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-col gap-4 pr-8 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-text-800">进度管理 · AGV 入库作业场景部署与调试</h2>
                <p className="mt-2 text-sm text-text-500">按个人或小组维度监控任务进度、查看步骤明细并进行评分。</p>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                导出进度
              </Button>
            </div>
            <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-1 py-2">
              {renderProgressBoardContent()}
            </div>
          </div>
        </div>
      ) : null}

      {taskMgmtModalOpen ? (
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setTaskMgmtModalOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 z-[60] flex max-h-[90vh] w-[min(1280px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-border-200 bg-card shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-10 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => setTaskMgmtModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="border-b border-border-100 p-6 pr-10">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-text-800">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-base text-primary">📋</span>
                    课后管理
                  </h2>
                  <p className="mt-2 truncate text-sm text-text-500">
                    <span className="font-semibold text-text-700">{taskMgmtTaskName || "供应链规划与设计"}</span> · 详细学情分析与资源管理
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-3 lg:grid-cols-7">
                {[
                  { label: "模块数量", value: "6", icon: "◇", tone: "bg-sky-500/10 text-sky-600" },
                  { label: "任务数量", value: "151", icon: "✓", tone: "bg-emerald-500/10 text-emerald-600" },
                  { label: "课堂实训", value: "13", icon: "⌂", tone: "bg-purple-500/10 text-purple-600" },
                  { label: "教学资源", value: "138", icon: "⊞", tone: "bg-teal-500/10 text-teal-600" },
                  { label: "作业", value: "0", icon: "◫", tone: "bg-orange-500/10 text-orange-600" },
                  { label: "测验", value: "24", icon: "○", tone: "bg-lime-500/10 text-lime-700" },
                  { label: "课堂活动", value: "0", icon: "♢", tone: "bg-violet-500/10 text-violet-600" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl border border-border-100 bg-bg-50 p-3">
                    <div className={cn("grid h-10 w-10 place-items-center rounded-lg text-sm font-semibold", item.tone)}>{item.icon}</div>
                    <div className="min-w-0">
                      <p className="text-xs text-text-500">{item.label}</p>
                      <p className="mt-1 text-base font-semibold text-text-800">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 rounded-full border border-border-100 bg-bg-50 p-1">
                {[
                  { id: "analytics" as const, label: "学情分析" },
                  { id: "grades" as const, label: "成绩管理" },
                  { id: "grading" as const, label: "批阅管理" },
                  { id: "activities" as const, label: "活动管理" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTaskMgmtTab(tab.id)}
                    className={cn(
                      "h-9 rounded-full px-4 text-sm font-semibold transition",
                      taskMgmtTab === tab.id ? "bg-card text-text-900 shadow-sm" : "text-text-500 hover:bg-card/70 hover:text-text-800"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              {taskMgmtTab === "analytics" ? (
                <div className="space-y-4">
                  <div className="grid gap-4 lg:grid-cols-12">
                    <div className="rounded-xl border border-border-100 bg-card p-5 lg:col-span-8">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-400">LEARNING ACTIVITY</p>
                        <p className="text-base font-semibold text-text-800">学习动态监测</p>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-xl border border-border-100 bg-bg-50 p-4">
                          <p className="text-xs text-text-500">近七日访问次数</p>
                          <p className="mt-2 text-2xl font-semibold text-text-800">
                            0<span className="ml-1 text-sm font-medium text-text-500">次</span>
                          </p>
                          <svg className="mt-3 h-10 w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
                            <polyline
                              points="0,30 20,28 40,25 60,28 80,22 100,20 120,18 140,15 160,12 180,10 200,8"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className="text-primary"
                            />
                          </svg>
                        </div>
                        <div className="rounded-xl border border-border-100 bg-bg-50 p-4">
                          <p className="text-xs text-text-500">近七日在线学习人数</p>
                          <p className="mt-2 text-2xl font-semibold text-text-800">
                            0<span className="ml-1 text-sm font-medium text-text-500">人</span>
                          </p>
                          <svg className="mt-3 h-10 w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
                            <polyline
                              points="0,32 20,30 40,28 60,30 80,26 100,24 120,22 140,20 160,18 180,16 200,14"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className="text-primary"
                            />
                          </svg>
                        </div>
                        <div className="rounded-xl border border-border-100 bg-bg-50 p-4">
                          <p className="text-xs text-text-500">平均完成率</p>
                          <div className="mt-3 flex items-center justify-center">
                            <div className="relative h-[96px] w-[96px]">
                              <svg viewBox="0 0 120 120" className="h-full w-full">
                                <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="12" className="text-border-100" />
                                <circle
                                  cx="60"
                                  cy="60"
                                  r="52"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="12"
                                  strokeDasharray="326"
                                  strokeDashoffset="326"
                                  strokeLinecap="round"
                                  transform="rotate(-90 60 60)"
                                  className="text-primary"
                                />
                              </svg>
                              <div className="absolute inset-0 grid place-items-center text-xl font-semibold text-text-800">
                                0<span className="text-sm font-medium text-text-500">%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl border border-border-100 bg-bg-50 p-4">
                          <p className="text-xs text-text-500">平均分</p>
                          <div className="mt-3 flex items-center justify-center">
                            <div className="relative h-[96px] w-[96px]">
                              <svg viewBox="0 0 120 120" className="h-full w-full">
                                <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="12" className="text-border-100" />
                                <circle
                                  cx="60"
                                  cy="60"
                                  r="52"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="12"
                                  strokeDasharray="326"
                                  strokeDashoffset="326"
                                  strokeLinecap="round"
                                  transform="rotate(-90 60 60)"
                                  className="text-primary"
                                />
                              </svg>
                              <div className="absolute inset-0 grid place-items-center text-xl font-semibold text-text-800">
                                0<span className="text-sm font-medium text-text-500">分</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3 text-xs text-text-500">
                        <span className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          80~100 分
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          60~79 分
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-rose-500" />
                          60 分以下
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-border-200" />
                          未获得分数
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border-100 bg-card p-5 lg:col-span-4">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-400">RESOURCE VIEWING</p>
                        <p className="text-base font-semibold text-text-800">资源观看</p>
                      </div>
                      <div className="mt-4 space-y-4">
                        <div className="rounded-xl border border-border-100 bg-bg-50 p-4">
                          <p className="text-2xl font-semibold text-text-800">
                            80.7<span className="ml-1 text-sm font-medium text-text-500">分钟</span>
                          </p>
                          <p className="mt-1 text-xs text-text-500">平均观看时长</p>
                          <div className="mt-3 grid gap-2 text-xs text-text-500">
                            <div>
                              最长：<span className="font-semibold text-text-700">80.7</span>
                              <span className="ml-1">分钟</span>
                            </div>
                            <div>
                              最短：<span className="font-semibold text-text-700">80.7</span>
                              <span className="ml-1">分钟</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-border-100 bg-bg-50 p-4">
                          <div>
                            <p className="text-xs text-text-500">平均完成进度</p>
                            <p className="mt-2 text-sm font-semibold text-text-800">
                              2<span className="ml-1 text-xs font-medium text-text-500">个</span>
                            </p>
                          </div>
                          <div className="relative h-[72px] w-[72px]">
                            <svg viewBox="0 0 120 120" className="h-full w-full">
                              <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="12" className="text-border-100" />
                              <circle
                                cx="60"
                                cy="60"
                                r="52"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="12"
                                strokeDasharray="326"
                                strokeDashoffset="245"
                                strokeLinecap="round"
                                transform="rotate(-90 60 60)"
                                className="text-amber-500"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-text-500">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                            最高 2 个
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            最低 2 个
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-12">
                    {[
                      { title: "实训", meta: "共发布 13 个", tone: "text-text-800" },
                      { title: "作业", meta: "共发布 0 个", tone: "text-text-800" },
                      { title: "测验", meta: "共发布 24 个", tone: "text-text-800" },
                    ].map((item) => (
                      <div key={item.title} className="rounded-xl border border-border-100 bg-card p-5 lg:col-span-4">
                        <div className="space-y-1">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-400">
                            {item.title === "实训" ? "PRACTICAL TRAINING" : item.title === "作业" ? "HOMEWORK" : "QUIZZES"}
                          </p>
                          <p className={cn("text-base font-semibold", item.tone)}>
                            {item.title} <span className="text-xs font-medium text-text-500">({item.meta})</span>
                          </p>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-4">
                          {[
                            { label: "平均完成率", suffix: "%", value: "0" },
                            { label: "平均分", suffix: "分", value: "0" },
                          ].map((metric) => (
                            <div key={metric.label} className="rounded-xl border border-border-100 bg-bg-50 p-4">
                              <p className="text-xs text-text-500">{metric.label}</p>
                              <div className="mt-3 flex items-center justify-center">
                                <div className="relative h-[88px] w-[88px]">
                                  <svg viewBox="0 0 120 120" className="h-full w-full">
                                    <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="12" className="text-border-100" />
                                    <circle
                                      cx="60"
                                      cy="60"
                                      r="52"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="12"
                                      strokeDasharray="326"
                                      strokeDashoffset="326"
                                      strokeLinecap="round"
                                      transform="rotate(-90 60 60)"
                                      className="text-slate-400"
                                    />
                                  </svg>
                                  <div className="absolute inset-0 grid place-items-center text-lg font-semibold text-text-800">
                                    {metric.value}
                                    <span className="ml-1 text-xs font-medium text-text-500">{metric.suffix}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="rounded-xl border border-border-100 bg-card p-5 lg:col-span-12">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-400">CLASS ACTIVITIES</p>
                        <p className="text-base font-semibold text-text-800">
                          课堂活动 <span className="text-xs font-medium text-text-500">(共发布 0 次)</span>
                        </p>
                      </div>
                      <div className="mt-4 rounded-xl border border-dashed border-border-200 bg-bg-50 p-8 text-center text-sm text-text-500">
                        暂无数据
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {taskMgmtTab === "grades" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-100 bg-bg-50 px-4 py-3 text-sm text-text-600">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-card text-base">ℹ️</span>
                    <span className="font-semibold text-text-800">课堂成绩组成说明</span>
                    <span className="text-text-500">
                      总成绩 = <span className="font-semibold text-text-700">实训成绩 100%</span> +{" "}
                      <span className="font-semibold text-text-700">活动成绩 0%</span> +{" "}
                      <span className="font-semibold text-text-700">线下成绩 0%</span>
                    </span>
                    <button type="button" className="ml-auto text-primary hover:underline">
                      点击&quot;实训成绩&quot;可查看原实训成绩详情 →
                    </button>
                  </div>

                  <div className="flex flex-col gap-3 rounded-xl border border-border-100 bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="secondary" onClick={() => {}}>
                        权重
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {}}>
                        小组
                      </Button>
                    </div>
                    <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
                      <Select defaultValue="请选择小组">
                        <SelectTrigger className="h-9 w-[180px]">
                          <SelectValue placeholder="请选择小组" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="请选择小组">请选择小组</SelectItem>
                          <SelectItem value="默认小组">默认小组</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input className="h-9 w-[200px]" placeholder="请输入姓名" />
                      <Button size="icon" variant="outline" className="h-9 w-9">
                        🔍
                      </Button>
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <Button size="icon" variant="outline" className="h-9 w-9" title="刷新">
                        ↻
                      </Button>
                      <Button variant="outline" className="h-9">
                        导出 <span className="ml-1">▼</span>
                      </Button>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-border-100 bg-card">
                    <table className="min-w-full text-sm">
                      <thead className="bg-bg-50 text-left text-xs uppercase tracking-[0.16em] text-text-400">
                        <tr>
                          <th className="px-4 py-3">序号</th>
                          <th className="px-4 py-3">学号</th>
                          <th className="px-4 py-3">小组</th>
                          <th className="px-4 py-3">姓名</th>
                          <th className="px-4 py-3">实训成绩 100%</th>
                          <th className="px-4 py-3">活动成绩 0%</th>
                          <th className="px-4 py-3">线下成绩 0%</th>
                          <th className="px-4 py-3">总成绩</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-100">
                        {[
                          { id: "zcp", group: "默认小组", name: "张春鹏", practice: "0 分", activity: "待评分", offline: "0 分", total: "0 分" },
                          { id: "lxd", group: "默认小组", name: "李晓东", practice: "0 分", activity: "待评分", offline: "0 分", total: "0 分" },
                          { id: "wq", group: "默认小组", name: "王强", practice: "0 分", activity: "待评分", offline: "0 分", total: "0 分" },
                        ].map((row, index) => (
                          <tr key={row.id} className="hover:bg-bg-50">
                            <td className="px-4 py-3 text-text-500">{index + 1}</td>
                            <td className="px-4 py-3 font-semibold text-text-800">{row.id}</td>
                            <td className="px-4 py-3 text-text-500">{row.group}</td>
                            <td className="px-4 py-3 text-text-700">{row.name}</td>
                            <td className="px-4 py-3 text-primary hover:underline">
                              <button type="button" onClick={() => setPracticeScoreDetailOpen(true)}>
                                {row.practice}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-amber-600">{row.activity}</td>
                            <td className="px-4 py-3 text-text-500">{row.offline}</td>
                            <td className="px-4 py-3 text-text-700">{row.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {taskMgmtTab === "grading" ? (
                <div className="rounded-xl border border-border-100 bg-bg-50 p-6 text-sm text-text-500">批阅管理内容待接入数据。</div>
              ) : null}

              {taskMgmtTab === "activities" ? (
                <div className="rounded-xl border border-border-100 bg-bg-50 p-6 text-sm text-text-500">活动管理内容待接入数据。</div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {practiceScoreDetailOpen ? (
        <div className="fixed inset-0 z-[100] bg-black/40" onClick={() => setPracticeScoreDetailOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 z-[110] flex max-h-[85vh] w-[min(980px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-border-200 bg-card shadow-xl md:min-w-[720px]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative border-b border-border-100 bg-card px-6 py-4 text-center">
              <h2 className="text-base font-semibold text-text-800">实训成绩详情</h2>
              <button
                type="button"
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-border-100 bg-bg-50 text-text-700 transition hover:bg-card"
                onClick={() => setPracticeScoreDetailOpen(false)}
              >
                <span className="text-lg leading-none">×</span>
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              {practiceScoreDetailSeedRows.length === 0 ? (
                <div className="grid h-[240px] place-items-center text-sm text-text-500">暂无该实训成绩明细</div>
              ) : (
                <div className="overflow-hidden rounded-lg border border-border-100">
                  <table className="w-full table-fixed text-sm">
                    <thead className="sticky top-0 z-10 bg-bg-50 text-left text-sm font-semibold text-text-700">
                      <tr>
                        <th className="w-[180px] border border-border-100 px-4 py-3">模块名称</th>
                        <th className="w-[180px] border border-border-100 px-4 py-3">任务名称</th>
                        <th className="border border-border-100 px-4 py-3">考核内容</th>
                        <th className="w-[96px] border border-border-100 px-4 py-3 text-center">成绩</th>
                        <th className="w-[96px] border border-border-100 px-4 py-3 text-center">任务得分</th>
                      </tr>
                    </thead>
                    <tbody className="bg-card text-text-700">
                      {(() => {
                        const moduleCounts = new Map<string, number>()
                        const taskCounts = new Map<string, number>()
                        practiceScoreDetailSeedRows.forEach((row) => {
                          moduleCounts.set(row.moduleName, (moduleCounts.get(row.moduleName) ?? 0) + 1)
                          const taskKey = `${row.moduleName}||${row.taskName}`
                          taskCounts.set(taskKey, (taskCounts.get(taskKey) ?? 0) + 1)
                        })
                        const moduleSeen = new Set<string>()
                        const taskSeen = new Set<string>()
                        return practiceScoreDetailSeedRows.map((row, index) => {
                          const moduleRowSpan = moduleSeen.has(row.moduleName) ? 0 : (moduleCounts.get(row.moduleName) ?? 1)
                          moduleSeen.add(row.moduleName)
                          const taskKey = `${row.moduleName}||${row.taskName}`
                          const taskRowSpan = taskSeen.has(taskKey) ? 0 : (taskCounts.get(taskKey) ?? 1)
                          taskSeen.add(taskKey)
                          return (
                            <tr key={`${row.moduleName}-${row.taskName}-${index}`} className="bg-white">
                              {moduleRowSpan > 0 ? (
                                <td rowSpan={moduleRowSpan} className="align-top border border-border-100 px-4 py-3 whitespace-normal break-words">
                                  {row.moduleName}
                                </td>
                              ) : null}
                              {taskRowSpan > 0 ? (
                                <td rowSpan={taskRowSpan} className="align-top border border-border-100 px-4 py-3 whitespace-normal break-words">
                                  {row.taskName}
                                </td>
                              ) : null}
                              <td className="border border-border-100 px-4 py-3 whitespace-normal break-words">{row.assessment}</td>
                              <td className="border border-border-100 px-4 py-3 text-center tabular-nums">
                                {row.scoreClickable ? (
                                  <button
                                    type="button"
                                    className="text-primary hover:underline"
                                    onClick={() => {
                                      setPracticeScoreDetailOpen(false)
                                      setProgressModalOpen(true)
                                    }}
                                  >
                                    {formatTwoDecimal(row.score)}
                                  </button>
                                ) : (
                                  formatTwoDecimal(row.score)
                                )}
                              </td>
                              <td className="border border-border-100 px-4 py-3 text-center tabular-nums">{formatTwoDecimal(row.taskScore)}</td>
                            </tr>
                          )
                        })
                      })()}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {studentMoveModalOpen ? (
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setStudentMoveModalOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 z-[60] w-[min(640px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-200 bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => setStudentMoveModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="pr-8">
              <h2 className="text-lg font-semibold text-text-800">批量移动学员</h2>
              <p className="mt-2 text-sm text-text-500">
                已选中 <span className="font-semibold text-text-700">{studentMoveStudentIds.length}</span> 名学员将被移动
              </p>
            </div>
            <div className="mt-5 space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-700">目标分组</p>
                <Select value={studentMoveTargetGroup} onValueChange={setStudentMoveTargetGroup}>
                  <SelectTrigger>
                    <SelectValue placeholder="请选择目标分组" />
                  </SelectTrigger>
                  <SelectContent>
                  {activeClassRecord.groups.map((group) => (
                    <SelectItem key={`move-${group}`} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setStudentMoveModalOpen(false)}>
                  取消
                </Button>
                <Button onClick={handleConfirmMoveStudents}>确认移动</Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {studentEditModalOpen && studentEditDraft ? (
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setStudentEditModalOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 z-[60] w-[min(720px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-200 bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
              onClick={() => setStudentEditModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="pr-8">
              <h2 className="text-lg font-semibold text-text-800">编辑学员信息</h2>
              <p className="mt-2 text-sm text-text-500">支持编辑姓名、账号、学号、身份与分组。</p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-700">姓名</p>
                <Input
                  value={studentEditDraft.name}
                  onChange={(event) => setStudentEditDraft({ ...studentEditDraft, name: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-700">账号</p>
                <Input
                  value={studentEditDraft.account}
                  onChange={(event) => setStudentEditDraft({ ...studentEditDraft, account: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-700">学号</p>
                <Input
                  value={studentEditDraft.studentId}
                  onChange={(event) => setStudentEditDraft({ ...studentEditDraft, studentId: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-700">身份</p>
                <Select
                  value={studentEditDraft.role}
                  onValueChange={(value) => setStudentEditDraft({ ...studentEditDraft, role: value as StudentRecord["role"] })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="请选择身份" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="组长">组长</SelectItem>
                    <SelectItem value="组员">组员</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <p className="text-sm font-semibold text-text-700">所在分组</p>
                <Select value={studentEditDraft.group} onValueChange={(value) => setStudentEditDraft({ ...studentEditDraft, group: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="请选择分组" />
                  </SelectTrigger>
                  <SelectContent>
                  {activeClassRecord.groups.map((group) => (
                    <SelectItem key={`edit-group-${group}`} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setStudentEditModalOpen(false)
                  setStudentEditDraft(null)
                }}
              >
                取消
              </Button>
              <Button onClick={handleSaveEditStudent}>保存</Button>
            </div>
          </div>
        </div>
      ) : null}

      <AlertDialog open={Boolean(pendingRemoveStudentId)} onOpenChange={(open) => (!open ? setPendingRemoveStudentId("") : null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>移除学员</AlertDialogTitle>
            <AlertDialogDescription>确认后该学员将从当前班级移除。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive hover:bg-rose-600" onClick={handleConfirmRemoveStudent}>
              确认移除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={Boolean(pendingDeleteClassId)} onOpenChange={(open) => (!open ? setPendingDeleteClassId("") : null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>删除班级</AlertDialogTitle>
            <AlertDialogDescription>至少保留一个班级。确认后将删除该班级及其当前学生数据。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive hover:bg-rose-600" onClick={handleDeleteClass}>
              确认删除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
