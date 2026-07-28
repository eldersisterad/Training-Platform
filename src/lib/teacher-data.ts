export type AppView =
  | "dashboard"
  | "map"
  | "tasks"
  | "workbench"
  | "teacher"
  | "enterprise"
  | "profile"

export type TeacherTab = "overview" | "tasks" | "students"
export type BoardMode = "student" | "group"

export interface SidebarNavItem {
  id: AppView
  label: string
  icon: string
  badge?: string
  dot?: boolean
}

export interface MetricCardData {
  label: string
  value: string
  unit?: string
  change?: string
  detail?: string
  actionLabel?: string
  actionView?: AppView
  tone: "primary" | "success" | "warning" | "info"
  icon: string
}

export interface CapabilityItem {
  id: string
  name: string
  subtitle: string
  percent: number
  barClass: string
  isLowest?: boolean
}

export interface ActivityItem {
  id: string
  title: string
  task: string
  time: string
  tone: "upload" | "score" | "team"
}

export interface DashboardData {
  insight: string
  metrics: MetricCardData[]
  capabilitiesTitle: string
  capabilitiesSubtitle?: string
  capabilities: CapabilityItem[]
  careerMatch: {
    overall: string
    bestRole: string
    gapCount: string
    coveredCount: string
    roles: { name: string; percent: string; active?: boolean; color: string }[]
    recommendedJobs?: { id: string; title: string; company: string; match: string }[]
  }
  activitiesTitle: string
  activities: ActivityItem[]
  currentTaskTitle: string
}

export interface MapUnitSkill {
  name: string
  meta: string
  status: "complete" | "active" | "glow" | "locked"
}

export interface MapUnit {
  id: string
  title: string
  percent: string
  badgeClass: string
  cardClass: string
  featured?: boolean
  skills: MapUnitSkill[]
}

export interface TaskItem {
  id: string
  title: string
  unit: string
  subUnit: string
  description: string
  hours: string
  participants: string
  groups: string
  progress: number
  progressClass: string
  status: "未开始" | "进行中" | "已完成"
  coverImage: string
}

export interface WorkbenchStep {
  id: string
  title: string
  shortTitle: string
  subtitle: string
  progress: string
  guide: string[]
}

export interface OverviewGradeRow {
  unit: string
  excellentClass: string
  goodClass: string
  passClass: string
  failClass: string
  avg: string
}

export interface OverviewTaskStatusRow {
  unit: string
  completedClass: string
  progressClass: string
  pendingClass: string
  count: string
}

export interface UnitTaskItem {
  id: string
  title: string
  meta: string
  status: string
}

export interface SubUnitCard {
  id: string
  title: string
  meta: string
  stat: string
  warn: string
  tasks: UnitTaskItem[]
}

export interface UnitCardItem {
  id: string
  title: string
  meta: string
  rate: string
  score: string
  toneClass: string
  subUnits: SubUnitCard[]
}

export interface BoardRow {
  id: string
  label: string
  leaderOrGroup: string
  warning?: boolean
  dataMode: BoardMode
  steps: { label: string; state: "completed" | "active" | "pending" | "delayed" }[]
  progress: string
  progressClass: string
}

export interface StudentRecord {
  id: string
  name: string
  account: string
  studentId: string
  role: "组长" | "组员"
  group: string
  joined: string
}

export interface ClassRecord {
  id: string
  name: string
  description: string
  groups: string[]
  students: StudentRecord[]
}

export interface EnterpriseStudent {
  id: string
  name: string
  school: string
  status: "可招聘" | "训练中" | "停滞预警"
  role: string
  match: string
  matchTone: "high" | "medium" | "low"
  skills: { name: string; widthClass: string }[]
  warn?: string
}

export interface ScatterPoint {
  id: string
  name: string
  match: number
  progress: number
  level: "high" | "medium" | "low"
  group: string
  leftClass: string
  topClass: string
  studentId: string
  lastTrained: string
  rank: number
  skills: { name: string; value: number }[]
  records: { title: string; unit: string; date: string; score: number }[]
}

export const classOptions = [
  "全学院统计",
  "物流工程2301班",
  "物流工程2302班",
  "物流工程2303班",
  "智慧物流2301班",
] as const

export const sidebarNavItems: SidebarNavItem[] = [
  { id: "dashboard", label: "训练中心", icon: "⌂" },
  { id: "map", label: "工程地图", icon: "◇" },
  { id: "tasks", label: "工程任务库", icon: "▦", badge: "24" },
  { id: "workbench", label: "任务工作台", icon: "▶", dot: true },
  { id: "teacher", label: "训练管理", icon: "◎", badge: "6" },
  { id: "enterprise", label: "企业中心", icon: "🏢", badge: "5" },
  { id: "profile", label: "能力画像", icon: "◒" },
]

export const pageNames: Record<AppView, string> = {
  dashboard: "训练中心",
  map: "工程地图",
  tasks: "工程任务库",
  workbench: "任务工作台",
  teacher: "训练管理",
  enterprise: "企业中心",
  profile: "能力画像",
}

export const dashboardDataByClass: Record<string, DashboardData> = {
  全学院统计: {
    insight:
      "本周全学院训练整体稳定，设备装调与场地部署保持优势，但设备维护模块仍低于预期，建议优先推送《传感器基础排查》与虚拟仿真复测任务。",
    metrics: [
      { label: "本学期训练任务", value: "96", unit: "项", change: "较上周 +8", tone: "info", icon: "◫", actionLabel: "继续训练", actionView: "tasks" },
      { label: "岗位达成率", value: "76", unit: "%", detail: "已完成 612 人次 · 目标 85%", tone: "success", icon: "✓" },
      { label: "训练时长", value: "1258", unit: "小时", detail: "46 人正在学习", tone: "primary", icon: "⌁" },
      { label: "待批阅成果", value: "23", unit: "份", change: "较上周 +4", tone: "warning", icon: "◈", actionLabel: "前往批阅", actionView: "teacher" },
    ],
    capabilitiesTitle: "学院工程能力热区",
    capabilitiesSubtitle: "6 个能力单元热区与 AI 教学诊断入口",
    capabilities: [
      { id: "plan", name: "规划设计", subtitle: "仓储规划 · 流程设计 · 仿真验证", percent: 72, barClass: "w-[72%]" },
      { id: "site", name: "场地部署", subtitle: "现场勘测 · 标识部署 · 点位规划", percent: 84, barClass: "w-[84%]" },
      { id: "device", name: "设备装调", subtitle: "设备配置 · 点位标定 · 联机调试", percent: 79, barClass: "w-[79%]" },
      { id: "robot", name: "机器人训练", subtitle: "任务编排 · 协同控制 · 场景训练", percent: 61, barClass: "w-[61%]" },
      { id: "maintain", name: "设备维护", subtitle: "状态巡检 · 故障诊断 · 维护保养", percent: 48, barClass: "w-[48%]", isLowest: true },
      { id: "analysis", name: "运作分析", subtitle: "数据采集 · 效能分析 · 优化决策", percent: 66, barClass: "w-[66%]" },
    ],
    careerMatch: {
      overall: "81%",
      bestRole: "智慧物流设备工程师",
      gapCount: "3 项",
      coveredCount: "116 人",
      roles: [
        { name: "智慧物流设备工程师", percent: "81%", active: true, color: "#0d9488" },
        { name: "物流机器人装调工程师", percent: "74%", color: "#8978ff" },
        { name: "智慧仓规划助理工程师", percent: "71%", color: "#ff9f43" },
      ],
      recommendedJobs: [
        { id: "r1", title: "智慧物流设备工程师", company: "京东物流 · 上海", match: "84%" },
        { id: "r2", title: "物流机器人装调工程师", company: "顺丰科技 · 深圳", match: "79%" },
        { id: "r3", title: "智慧仓规划助理工程师", company: "菜鸟网络 · 杭州", match: "76%" },
        { id: "r4", title: "仓配运营分析助理", company: "极兔速递 · 苏州", match: "72%" },
      ],
    },
    activitiesTitle: "学院最近动态",
    activities: [
      { id: "a1", title: "物流工程2303班提交了 AGV 异常复测报告", task: "设备维护 · 传感器异常排查", time: "18 分钟前", tone: "upload" },
      { id: "a2", title: "AI 完成 12 份设备装调记录的智能批阅", task: "设备装调 · 点位标定", time: "1 小时前", tone: "score" },
      { id: "a3", title: "智慧物流2301班第三组恢复训练进度", task: "机器人训练 · 场景编排", time: "今天 09:30", tone: "team" },
    ],
    currentTaskTitle: "当前热门任务",
  },
  物流工程2301班: {
    insight:
      "本周物流工程2301班整体表现良好，林一凡等 6 名同学进步显著（+12%），但「设备维护」模块通过率仍偏低，建议针对「传感器异常排查」追加专项微课。",
    metrics: [
      { label: "本学期训练任务", value: "24", unit: "项", change: "较上周 +4", tone: "info", icon: "◫", actionLabel: "继续训练", actionView: "tasks" },
      { label: "岗位达成率", value: "78", unit: "%", detail: "已完成 186 人次 · 目标 85%", tone: "success", icon: "✓" },
      { label: "训练时长", value: "326", unit: "小时", detail: "28 人正在学习", tone: "primary", icon: "⌁" },
      { label: "待批阅成果", value: "6", unit: "份", change: "较上周 +2", tone: "warning", icon: "◈", actionLabel: "前往批阅", actionView: "teacher" },
    ],
    capabilitiesTitle: "班级工程能力热区",
    capabilitiesSubtitle: "6 个能力单元热区与 AI 教学诊断入口",
    capabilities: [
      { id: "plan", name: "规划设计", subtitle: "仓储规划 · 流程设计 · 仿真验证", percent: 68, barClass: "w-[68%]" },
      { id: "site", name: "场地部署", subtitle: "现场勘测 · 标识部署 · 点位规划", percent: 84, barClass: "w-[84%]" },
      { id: "device", name: "设备装调", subtitle: "设备配置 · 点位标定 · 联机调试", percent: 76, barClass: "w-[76%]" },
      { id: "robot", name: "机器人训练", subtitle: "任务编排 · 协同控制 · 场景训练", percent: 52, barClass: "w-[52%]" },
      { id: "maintain", name: "设备维护", subtitle: "状态巡检 · 故障诊断 · 维护保养", percent: 45, barClass: "w-[45%]", isLowest: true },
      { id: "analysis", name: "运作分析", subtitle: "数据采集 · 效能分析 · 优化决策", percent: 61, barClass: "w-[61%]" },
    ],
    careerMatch: {
      overall: "82%",
      bestRole: "智慧物流设备工程师",
      gapCount: "3 项",
      coveredCount: "26 人",
      roles: [
        { name: "智慧物流设备工程师", percent: "82%", active: true, color: "#0d9488" },
        { name: "物流机器人装调工程师", percent: "68%", color: "#8978ff" },
        { name: "智慧仓规划助理工程师", percent: "74%", color: "#ff9f43" },
      ],
      recommendedJobs: [
        { id: "r1", title: "智慧物流设备工程师", company: "京东物流 · 上海", match: "86%" },
        { id: "r2", title: "物流机器人装调工程师", company: "顺丰科技 · 深圳", match: "80%" },
        { id: "r3", title: "智慧仓规划助理工程师", company: "菜鸟网络 · 杭州", match: "76%" },
        { id: "r4", title: "仓配实施助理工程师", company: "德邦快递 · 宁波", match: "71%" },
      ],
    },
    activitiesTitle: "班级最近动态",
    activities: [
      { id: "a1", title: "第一组上传了场地检查全景照片", task: "场地部署 · 场地检查", time: "15 分钟前", tone: "upload" },
      { id: "a2", title: "AI 完成第三组参数配置记录批阅", task: "设备装调 · 系统配置", time: "1 小时前", tone: "score" },
      { id: "a3", title: "第五组触发训练停滞预警", task: "设备维护 · 故障诊断", time: "今天 08:40", tone: "team" },
    ],
    currentTaskTitle: "当前进行任务",
  },
  物流工程2302班: {
    insight:
      "物流工程2302班完成度稳定，但机器人训练与运作分析的联动不足，建议增加一次异常诊断微训练，帮助学生形成从数据采集到优化决策的完整闭环。",
    metrics: [
      { label: "本学期训练任务", value: "22", unit: "项", change: "较上周 +3", tone: "info", icon: "◫", actionLabel: "继续训练", actionView: "tasks" },
      { label: "岗位达成率", value: "74", unit: "%", detail: "已完成 168 人次 · 目标 85%", tone: "success", icon: "✓" },
      { label: "训练时长", value: "284", unit: "小时", detail: "21 人正在学习", tone: "primary", icon: "⌁" },
      { label: "待批阅成果", value: "7", unit: "份", change: "较上周 +1", tone: "warning", icon: "◈", actionLabel: "前往批阅", actionView: "teacher" },
    ],
    capabilitiesTitle: "班级工程能力热区",
    capabilitiesSubtitle: "6 个能力单元热区与 AI 教学诊断入口",
    capabilities: [
      { id: "plan", name: "规划设计", subtitle: "仓储规划 · 流程设计 · 仿真验证", percent: 64, barClass: "w-[64%]" },
      { id: "site", name: "场地部署", subtitle: "现场勘测 · 标识部署 · 点位规划", percent: 79, barClass: "w-[79%]" },
      { id: "device", name: "设备装调", subtitle: "设备配置 · 点位标定 · 联机调试", percent: 72, barClass: "w-[72%]" },
      { id: "robot", name: "机器人训练", subtitle: "任务编排 · 协同控制 · 场景训练", percent: 58, barClass: "w-[58%]" },
      { id: "maintain", name: "设备维护", subtitle: "状态巡检 · 故障诊断 · 维护保养", percent: 49, barClass: "w-[49%]", isLowest: true },
      { id: "analysis", name: "运作分析", subtitle: "数据采集 · 效能分析 · 优化决策", percent: 59, barClass: "w-[59%]" },
    ],
    careerMatch: {
      overall: "74%",
      bestRole: "智慧物流设备工程师",
      gapCount: "4 项",
      coveredCount: "22 人",
      roles: [
        { name: "智慧物流设备工程师", percent: "74%", active: true, color: "#0d9488" },
        { name: "物流机器人装调工程师", percent: "69%", color: "#8978ff" },
        { name: "智慧仓规划助理工程师", percent: "66%", color: "#ff9f43" },
      ],
      recommendedJobs: [
        { id: "r1", title: "智慧物流设备工程师", company: "京东物流 · 上海", match: "78%" },
        { id: "r2", title: "物流机器人装调工程师", company: "顺丰科技 · 深圳", match: "75%" },
        { id: "r3", title: "智慧仓规划助理工程师", company: "菜鸟网络 · 杭州", match: "69%" },
        { id: "r4", title: "仓储运营协调员", company: "中通快运 · 杭州", match: "67%" },
      ],
    },
    activitiesTitle: "班级最近动态",
    activities: [
      { id: "a1", title: "第二组提交了 AGV 空载调试视频", task: "设备装调 · 调试运行", time: "28 分钟前", tone: "upload" },
      { id: "a2", title: "AI 完成 8 份验收报告批阅", task: "任务总结 · 验收报告", time: "2 小时前", tone: "score" },
      { id: "a3", title: "启航小组恢复任务进度", task: "机器人训练 · 任务编排", time: "昨天", tone: "team" },
    ],
    currentTaskTitle: "当前进行任务",
  },
  物流工程2303班: {
    insight:
      "物流工程2303班整体适配度较高，场地部署与设备装调优势明显，建议把优势小组的操作过程沉淀为标准化示范案例，供全班复盘使用。",
    metrics: [
      { label: "本学期训练任务", value: "26", unit: "项", change: "较上周 +2", tone: "info", icon: "◫", actionLabel: "继续训练", actionView: "tasks" },
      { label: "岗位达成率", value: "81", unit: "%", detail: "已完成 194 人次 · 目标 85%", tone: "success", icon: "✓" },
      { label: "训练时长", value: "338", unit: "小时", detail: "24 人正在学习", tone: "primary", icon: "⌁" },
      { label: "待批阅成果", value: "5", unit: "份", change: "较上周 -1", tone: "warning", icon: "◈", actionLabel: "前往批阅", actionView: "teacher" },
    ],
    capabilitiesTitle: "班级工程能力热区",
    capabilitiesSubtitle: "6 个能力单元热区与 AI 教学诊断入口",
    capabilities: [
      { id: "plan", name: "规划设计", subtitle: "仓储规划 · 流程设计 · 仿真验证", percent: 73, barClass: "w-[73%]" },
      { id: "site", name: "场地部署", subtitle: "现场勘测 · 标识部署 · 点位规划", percent: 86, barClass: "w-[86%]" },
      { id: "device", name: "设备装调", subtitle: "设备配置 · 点位标定 · 联机调试", percent: 81, barClass: "w-[81%]" },
      { id: "robot", name: "机器人训练", subtitle: "任务编排 · 协同控制 · 场景训练", percent: 64, barClass: "w-[64%]" },
      { id: "maintain", name: "设备维护", subtitle: "状态巡检 · 故障诊断 · 维护保养", percent: 52, barClass: "w-[52%]", isLowest: true },
      { id: "analysis", name: "运作分析", subtitle: "数据采集 · 效能分析 · 优化决策", percent: 68, barClass: "w-[68%]" },
    ],
    careerMatch: {
      overall: "84%",
      bestRole: "智慧物流设备工程师",
      gapCount: "2 项",
      coveredCount: "28 人",
      roles: [
        { name: "智慧物流设备工程师", percent: "84%", active: true, color: "#0d9488" },
        { name: "物流机器人装调工程师", percent: "76%", color: "#8978ff" },
        { name: "智慧仓规划助理工程师", percent: "73%", color: "#ff9f43" },
      ],
      recommendedJobs: [
        { id: "r1", title: "智慧物流设备工程师", company: "京东物流 · 上海", match: "89%" },
        { id: "r2", title: "物流机器人装调工程师", company: "顺丰科技 · 深圳", match: "82%" },
        { id: "r3", title: "智慧仓规划助理工程师", company: "菜鸟网络 · 杭州", match: "78%" },
        { id: "r4", title: "智慧仓实施工程师", company: "苏宁物流 · 南京", match: "75%" },
      ],
    },
    activitiesTitle: "班级最近动态",
    activities: [
      { id: "a1", title: "领航小组上传了系统配置截图集", task: "设备装调 · 系统配置", time: "9 分钟前", tone: "upload" },
      { id: "a2", title: "AI 完成 6 份复测结果分析", task: "设备维护 · 故障诊断", time: "今天 10:20", tone: "score" },
      { id: "a3", title: "第三组完成整任务闭环", task: "任务总结 · 验收报告", time: "昨天", tone: "team" },
    ],
    currentTaskTitle: "当前进行任务",
  },
  智慧物流2301班: {
    insight:
      "智慧物流2301班在运作分析上基础较好，但机器人训练的协同编排仍需提升，建议增加一次多机器人联动演练，并输出复盘模板。",
    metrics: [
      { label: "本学期训练任务", value: "23", unit: "项", change: "较上周 +2", tone: "info", icon: "◫", actionLabel: "继续训练", actionView: "tasks" },
      { label: "岗位达成率", value: "76", unit: "%", detail: "已完成 172 人次 · 目标 85%", tone: "success", icon: "✓" },
      { label: "训练时长", value: "296", unit: "小时", detail: "19 人正在学习", tone: "primary", icon: "⌁" },
      { label: "待批阅成果", value: "5", unit: "份", change: "较上周 +1", tone: "warning", icon: "◈", actionLabel: "前往批阅", actionView: "teacher" },
    ],
    capabilitiesTitle: "班级工程能力热区",
    capabilitiesSubtitle: "6 个能力单元热区与 AI 教学诊断入口",
    capabilities: [
      { id: "plan", name: "规划设计", subtitle: "仓储规划 · 流程设计 · 仿真验证", percent: 69, barClass: "w-[69%]" },
      { id: "site", name: "场地部署", subtitle: "现场勘测 · 标识部署 · 点位规划", percent: 78, barClass: "w-[78%]" },
      { id: "device", name: "设备装调", subtitle: "设备配置 · 点位标定 · 联机调试", percent: 74, barClass: "w-[74%]" },
      { id: "robot", name: "机器人训练", subtitle: "任务编排 · 协同控制 · 场景训练", percent: 56, barClass: "w-[56%]" },
      { id: "maintain", name: "设备维护", subtitle: "状态巡检 · 故障诊断 · 维护保养", percent: 47, barClass: "w-[47%]", isLowest: true },
      { id: "analysis", name: "运作分析", subtitle: "数据采集 · 效能分析 · 优化决策", percent: 72, barClass: "w-[72%]" },
    ],
    careerMatch: {
      overall: "76%",
      bestRole: "智慧物流设备工程师",
      gapCount: "3 项",
      coveredCount: "21 人",
      roles: [
        { name: "智慧物流设备工程师", percent: "76%", active: true, color: "#0d9488" },
        { name: "物流机器人装调工程师", percent: "72%", color: "#8978ff" },
        { name: "智慧仓规划助理工程师", percent: "70%", color: "#ff9f43" },
      ],
      recommendedJobs: [
        { id: "r1", title: "智慧物流设备工程师", company: "京东物流 · 上海", match: "82%" },
        { id: "r2", title: "物流机器人装调工程师", company: "顺丰科技 · 深圳", match: "77%" },
        { id: "r3", title: "智慧仓规划助理工程师", company: "菜鸟网络 · 杭州", match: "72%" },
        { id: "r4", title: "运作分析专员", company: "日日顺供应链 · 青岛", match: "71%" },
      ],
    },
    activitiesTitle: "班级最近动态",
    activities: [
      { id: "a1", title: "智行小组补交了运行轨迹分析图", task: "运作分析 · 数据采集", time: "36 分钟前", tone: "upload" },
      { id: "a2", title: "AI 完成 4 份调试记录复核", task: "机器人训练 · 场景训练", time: "今天 11:10", tone: "score" },
      { id: "a3", title: "第二组完成验收包提交", task: "任务总结 · 验收报告", time: "昨天", tone: "team" },
    ],
    currentTaskTitle: "当前进行任务",
  },
}

export const mapCareerButtons = [
  { id: "job-1", label: "智能物流设备实施工程师", percent: "78%" },
  { id: "job-2", label: "物流机器人装调工程师", percent: "72%" },
  { id: "job-3", label: "智慧仓规划助理工程师", percent: "68%" },
]

export const mapUnits: MapUnit[] = [
  {
    id: "map-1",
    title: "规划设计",
    percent: "68%",
    badgeClass: "bg-cyan-50 text-cyan-700",
    cardClass: "border-cyan-200",
    skills: [
      { name: "业务需求分析", meta: "平均得分 88", status: "complete" },
      { name: "设备配置", meta: "平均得分 84", status: "complete" },
      { name: "布局规划", meta: "4 个小组跟进中", status: "active" },
      { name: "仿真分析", meta: "待下轮训练解锁", status: "locked" },
    ],
  },
  {
    id: "map-2",
    title: "场地部署",
    percent: "84%",
    badgeClass: "bg-purple-50 text-purple-600",
    cardClass: "border-purple-200",
    featured: true,
    skills: [
      { name: "实施准备与计划", meta: "3 项任务 · 评分 91", status: "complete" },
      { name: "硬件与物流设施部署", meta: "2 项任务 · 评分 89", status: "complete" },
      { name: "网络与软件系统部署", meta: "当前任务正在重点跟进", status: "glow" },
    ],
  },
  {
    id: "map-3",
    title: "设备装调",
    percent: "76%",
    badgeClass: "bg-lime-50 text-lime-600",
    cardClass: "border-lime-200",
    skills: [
      { name: "自动化设备装调", meta: "3 项任务 · 评分 90", status: "complete" },
      { name: "具身智能设备装调", meta: "当前任务正在点亮", status: "glow" },
      { name: "多设备协同调试", meta: "2 个小组存在偏差预警", status: "active" },
    ],
  },
  {
    id: "map-4",
    title: "机器人训练",
    percent: "52%",
    badgeClass: "bg-blue-50 text-blue-700",
    cardClass: "border-blue-200",
    skills: [
      { name: "智能机械臂训练", meta: "2 项任务 · 评分 85", status: "complete" },
      { name: "具身机器人训练", meta: "训练进度 35%", status: "active" },
    ],
  },
  {
    id: "map-5",
    title: "设备维护",
    percent: "45%",
    badgeClass: "bg-rose-50 text-rose-600",
    cardClass: "border-rose-200",
    skills: [
      { name: "自动化设备维护", meta: "2 项任务 · 评分 82", status: "complete" },
      { name: "具身智能设备维护", meta: "待强化", status: "locked" },
    ],
  },
  {
    id: "map-6",
    title: "运作分析",
    percent: "61%",
    badgeClass: "bg-amber-50 text-amber-700",
    cardClass: "border-amber-200",
    skills: [
      { name: "设备效能分析", meta: "2 项任务 · 评分 82", status: "complete" },
      { name: "作业效能分析", meta: "训练进度 56%", status: "active" },
    ],
  },
]

const taskTemplates: Array<Omit<TaskItem, "id" | "progressClass" | "coverImage"> & { progressClass: string }> = [
  { title: "智慧仓业务需求分析", unit: "规划设计", subUnit: "业务需求分析", description: "以物流规划工程师角色，梳理仓储出入库业务流程，拆解企业仓储核心需求，输出标准化需求分析文档，支撑教师开展学情评价。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智慧仓设备配置", unit: "规划设计", subUnit: "设备配置", description: "结合仓储业务需求匹配自动化、具身机器人设备清单，完成设备参数选型与布局配套配置，形成设备配置方案。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智慧仓布局规划", unit: "规划设计", subUnit: "布局规划", description: "结合仓储业务需求与设备配置情况，完成智慧仓功能区布局设计与动线规划，输出仓储布局方案与布局评价。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智慧仓仿真分析", unit: "规划设计", subUnit: "仿真分析", description: "基于智慧仓布局方案与设备配置方案，运用物流仿真软件完成仓库运行仿真验证，分析瓶颈并优化方案。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "实施部署项目计划书制定", unit: "场地部署", subUnit: "实施准备与计划", description: "以物流现场工程师角色，编制智慧仓实施部署项目计划书，明确项目范围、工期计划、资源需求与风险管理策略。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "弹线贴码", unit: "场地部署", subUnit: "硬件与物流设施部署", description: "根据仓储布局图纸进行现场弹线定位，完成地面标识、导航二维码及货位编码的精准粘贴与校对。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "货架安装", unit: "场地部署", subUnit: "硬件与物流设施部署", description: "完成仓储货架的现场组装、垂直度校正、水平调整及固定安装，确保货架系统符合安全标准与存储要求。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "充电站部署", unit: "场地部署", subUnit: "硬件与物流设施部署", description: "完成AGV充电站的基础施工、电气接驳、位置标定与系统联调，确保充电设备安全稳定运行。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "工作站部署", unit: "场地部署", subUnit: "硬件与物流设施部署", description: "完成仓储工作站的硬件安装、网络配置、系统部署与功能验证，确保各工作站具备正常作业能力。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "网络环境部署", unit: "场地部署", subUnit: "网络与软件系统部署", description: "完成智慧仓网络环境搭建，包括无线AP部署、网络交换机配置、VLAN划分与网络连通性测试。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智慧仓系统安装部署", unit: "场地部署", subUnit: "网络与软件系统部署", description: "完成智慧仓管理系统的服务器部署、数据库配置、应用安装与系统初始化，支撑后续仓储业务运行。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "设备开箱检查", unit: "设备装调", subUnit: "自动化设备装调", description: "按照设备开箱验收流程，完成AGV、货架、充电站等设备的开箱检查、型号核对、外观检查与附件清点。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "设备安装", unit: "设备装调", subUnit: "自动化设备装调", description: "完成AGV及相关自动化设备的物理安装、电气接驳与基础功能调试，确保设备达到可运行状态。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "设备配置与调试", unit: "设备装调", subUnit: "自动化设备装调", description: "完成AGV控制参数配置、导航参数标定、安全参数设置与空载/负载运行调试。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "环境建图", unit: "设备装调", subUnit: "具身智能设备装调", description: "使用SLAM技术完成仓储环境的地图构建与优化，建立高精度环境地图，支撑具身智能设备的自主导航。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "点位标定", unit: "设备装调", subUnit: "具身智能设备装调", description: "在已构建的环境地图中完成关键作业点位的精确标定，包括工作站、充电站、货架位置等。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "人形机器人设备部署调试", unit: "设备装调", subUnit: "具身智能设备装调", description: "完成人形机器人的开箱检查、硬件组装、系统初始化与基础运动功能调试。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "人形机器人的任务编排", unit: "设备装调", subUnit: "具身智能设备装调", description: "使用人形机器人编排工具完成仓储作业任务的流程编排、动作序列设计与任务验证。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机械臂设备部署调试", unit: "设备装调", subUnit: "具身智能设备装调", description: "完成机械臂的开箱检查、硬件安装、系统配置与基础功能调试，实现抓取、放置等基础动作。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机械臂拣选任务编排", unit: "设备装调", subUnit: "具身智能设备装调", description: "使用机械臂编程工具完成仓储拣选任务的流程编排、动作参数设置与任务执行验证。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "轮式机器人设备部署调试", unit: "设备装调", subUnit: "具身智能设备装调", description: "完成轮式机器人的开箱检查、硬件组装、系统初始化与基础运动功能调试。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机器狗设备部署调试", unit: "设备装调", subUnit: "具身智能设备装调", description: "完成机器狗的开箱检查、硬件组装、系统初始化与基础运动功能调试。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "多机协作的入库作业执行", unit: "设备装调", subUnit: "多设备协同调试", description: "配置多台AGV协同完成入库作业任务，包括任务分配、路径规划、避障协调与作业监控。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "多机协作的出库作业执行", unit: "设备装调", subUnit: "多设备协同调试", description: "配置多台设备协同完成出库作业任务，验证多机协同的出库效率与稳定性。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "视觉抓取数据集构建与模型训练", unit: "机器人训练", subUnit: "智能机械臂训练", description: "构建机械臂视觉抓取训练数据集，完成目标检测模型训练与模型性能评估。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "模型部署与测试", unit: "机器人训练", subUnit: "智能机械臂训练", description: "将训练完成的视觉抓取模型部署至机械臂控制系统，完成模型在实际场景中的抓取测试与性能验证。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "人形机器人训练", unit: "机器人训练", subUnit: "具身机器人训练", description: "完成人形机器人在仓储场景中的自主导航、物体识别与搬运任务的训练与优化。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "轮式机器人训练", unit: "机器人训练", subUnit: "具身机器人训练", description: "完成轮式机器人在仓储场景中的路径规划、避障导航与物料搬运任务的训练与优化。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机器狗训练", unit: "机器人训练", subUnit: "具身机器人训练", description: "完成机器狗在仓储场景中的复杂地形通过、物品巡检与异常报警任务的训练与优化。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智能AGV设备的日常管理与维护", unit: "设备维护", subUnit: "自动化设备维护", description: "掌握AGV日常维护流程，包括设备点检、电池维护、传感器清洁与软件更新等标准维护操作。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智能AGV工作站的日常管理与维护", unit: "设备维护", subUnit: "自动化设备维护", description: "掌握工作站日常维护流程，包括工控机维护、外设检查、网络设备维护与系统日志分析。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "智能AGV常见故障及维修", unit: "设备维护", subUnit: "自动化设备维护", description: "学习AGV常见故障的诊断方法，包括定位偏差、通讯中断、路径偏离等故障的原因分析与维修处理。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "人形机器人的日常管理与维护", unit: "设备维护", subUnit: "具身智能设备维护", description: "掌握人形机器人的日常维护流程，包括关节检查、传感器标定、电池维护与系统更新。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "人形机器人的故障处理", unit: "设备维护", subUnit: "具身智能设备维护", description: "学习人形机器人常见故障的诊断与处理方法，包括关节异常、传感器失效、姿态失控等故障的排查与修复。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "轮式机器人的日常管理与维护", unit: "设备维护", subUnit: "具身智能设备维护", description: "掌握轮式机器人的日常维护流程，包括驱动系统检查、传感器标定、电池维护与软件更新。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "轮式机器人的故障处理", unit: "设备维护", subUnit: "具身智能设备维护", description: "学习轮式机器人常见故障的诊断与处理方法，包括驱动故障、导航异常、通讯中断等故障的排查与修复。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机器狗的日常管理与维护", unit: "设备维护", subUnit: "具身智能设备维护", description: "掌握机器狗的日常维护流程，包括关节检查、传感器标定、电池维护与系统更新。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "机器狗的故障处理", unit: "设备维护", subUnit: "具身智能设备维护", description: "学习机器狗常见故障的诊断与处理方法，包括关节异常、传感器失效、姿态失控等故障的排查与修复。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "设备效能指标分析", unit: "运作分析", subUnit: "设备效能分析", description: "统计AGV等设备的运行效率、故障率、利用率等关键效能指标，分析设备运行瓶颈并提出改进建议。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "设备成本分析", unit: "运作分析", subUnit: "设备效能分析", description: "分析AGV等设备的采购成本、运行成本、维护成本与折旧成本，评估设备综合运营成本效益。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "作业效能指标分析", unit: "运作分析", subUnit: "作业效能分析", description: "统计入库出库单量、单货处理时长、订单完成时效、多机协同等待耗时，分析仓储作业瓶颈并优化流程。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
  { title: "作业成本分析", unit: "运作分析", subUnit: "作业效能分析", description: "拆分仓储入库、分拣、出库全流程人工、能耗、设备损耗成本，核算单订单作业成本，提出降本优化策略。", hours: "4 学时", participants: "32 人参与", groups: "执行小组 8", progress: 57, progressClass: "w-[57%]", status: "进行中" },
]

function buildTaskCoverImage(seed: string) {
  return `https://picsum.photos/seed/${seed}/640/360`
}

export const taskItems: TaskItem[] = taskTemplates.map((task, index) => ({
  ...task,
  id: `task-${index + 1}`,
  coverImage: buildTaskCoverImage(`teacher-task-${index + 1}`),
}))

export const workbenchSteps: WorkbenchStep[] = [
  {
    id: "theory",
    title: "理论学习",
    shortTitle: "理论学习",
    subtitle: "完成 AGV 入库作业操作规范学习与资源下载",
    progress: "14%",
    guide: ["观看《AGV 入库作业操作规范》视频", "下载操作手册、部署方案和演示视频", "确认本次任务目标、交付物与评分标准"],
  },
  {
    id: "step1",
    title: "步骤一：场地检查",
    shortTitle: "场地检查",
    subtitle: "核对训练区域、通道净空和基础安全条件",
    progress: "28%",
    guide: ["检查地面平整度与通道净空", "确认导航标线区域无障碍物", "测量并记录场地尺寸", "上传场地全景照片"],
  },
  {
    id: "step2",
    title: "步骤二：设备安装",
    shortTitle: "设备安装",
    subtitle: "完成充电站、磁条和工作站终端的部署",
    progress: "42%",
    guide: ["部署充电站和工作站终端", "安装导航磁条或二维码标签", "检查线缆固定与电源状态", "拍摄安装过程照片"],
  },
  {
    id: "step3",
    title: "步骤三：系统配置",
    shortTitle: "系统配置",
    subtitle: "完成 AGV 控制台参数、路径与任务调度规则设置",
    progress: "57%",
    guide: ["配置 AGV 控制台基础参数", "设置导航路径与关键站点", "配置任务调度规则", "导出配置截图并归档"],
  },
  {
    id: "step4",
    title: "步骤四：调试运行",
    shortTitle: "调试运行",
    subtitle: "执行空载运行测试并记录运行轨迹数据",
    progress: "71%",
    guide: ["下发空载运行测试任务", "记录运行轨迹与偏差数据", "调整运行参数并复测", "上传运行视频"],
  },
  {
    id: "step5",
    title: "步骤五：验收报告",
    shortTitle: "验收报告",
    subtitle: "汇总所有材料并提交完整的验收报告包",
    progress: "85%",
    guide: ["汇总所有步骤成果材料", "填写验收报告模板", "补充异常处理记录", "提交完整的验收文档包"],
  },
  {
    id: "summary",
    title: "任务总结",
    shortTitle: "任务总结",
    subtitle: "汇总评分结果、提交任务并形成复盘闭环",
    progress: "100%",
    guide: ["查看阶段评分与评语", "完成任务复盘", "提交任务总结并归档"],
  },
]

export const teacherGuideSteps = [
  "理解任务与作业流程",
  "场地与设备安全检查",
  "场地标识与路径确认",
  "AGV 设备配置与点位标定",
  "执行入库作业测试",
  "异常记录与问题处理",
  "成果整理与任务提交",
]

export const quickTeacherPrompts = [
  "分析 P-03 偏差原因",
  "生成复测指导建议",
  "检查当前参数设置",
]

export const teacherAiReplies: Record<string, string> = {
  "分析 P-03 偏差原因": "根据当前上传的轨迹与截图，P-03 偏差主要出现在二维码标签识别阶段，建议先复核点位标识完整性，再执行 2 次空载复测。",
  "生成复测指导建议": "建议按「空载复测 → 偏差记录 → 参数微调 → 带载复测」的顺序执行，并要求学生同步提交一份复测过程记录单。",
  "检查当前参数设置": "当前参数中转向补偿值偏保守，建议优先检查导航路径节点间距、回转半径和急停阈值是否与现场点位一致。",
}

export const workbenchAiSeedMessages = [
  { id: "msg-1", role: "ai", text: "我是 AI 实训助手，可以帮助你分析 AGV 部署、调试运行和验收报告的关键问题。" },
  { id: "msg-2", role: "user", text: "场地检查时最需要关注什么？" },
  { id: "msg-3", role: "ai", text: "优先关注地面平整度、导航标线区域清洁、通道宽度和强光干扰，这四项最容易影响 AGV 路径精度。" },
] as const

export const floatingAiReplies = [
  "已为您分析班级数据，物流工程2301班当前在「设备维护」模块存在明显短板，建议优先布置专项补强任务。",
  "根据学情数据，建议为 3 名预警学生推送《传感器基础排查》微课，并在下周安排复测。",
  "当前班级整体达标率 78%，其中「场地部署」模块表现最好，建议把优势小组操作流程沉淀为模板。",
  "已为您生成教学建议：先补故障诊断，再加一次虚拟仿真练习，最后安排小组复盘汇报。",
  "好的，已记录。您可以在训练管理中继续查看小组进度、评分状态和待关注学生列表。",
]

export const overviewMetrics = [
  { label: "实训任务完成率", value: "72%" },
  { label: "学生达标率", value: "85%" },
  { label: "班级平均分", value: "82.5" },
  { label: "总实训任务", value: "16" },
]

export const overviewGradeRows: OverviewGradeRow[] = [
  { unit: "规划设计", excellentClass: "w-[18%]", goodClass: "w-[34%]", passClass: "w-[36%]", failClass: "w-[12%]", avg: "82" },
  { unit: "场地部署", excellentClass: "w-[26%]", goodClass: "w-[38%]", passClass: "w-[28%]", failClass: "w-[8%]", avg: "86" },
  { unit: "设备装调", excellentClass: "w-[22%]", goodClass: "w-[35%]", passClass: "w-[32%]", failClass: "w-[11%]", avg: "81" },
  { unit: "机器人训练", excellentClass: "w-[10%]", goodClass: "w-[26%]", passClass: "w-[43%]", failClass: "w-[21%]", avg: "72" },
  { unit: "设备维护", excellentClass: "w-[8%]", goodClass: "w-[20%]", passClass: "w-[38%]", failClass: "w-[34%]", avg: "65" },
  { unit: "运作分析", excellentClass: "w-[14%]", goodClass: "w-[30%]", passClass: "w-[39%]", failClass: "w-[17%]", avg: "74" },
]

export const overviewTaskStatusRows: OverviewTaskStatusRow[] = [
  { unit: "规划设计", completedClass: "w-[46%]", progressClass: "w-[34%]", pendingClass: "w-[20%]", count: "6/9" },
  { unit: "场地部署", completedClass: "w-[55%]", progressClass: "w-[28%]", pendingClass: "w-[17%]", count: "7/9" },
  { unit: "设备装调", completedClass: "w-[48%]", progressClass: "w-[37%]", pendingClass: "w-[15%]", count: "8/11" },
  { unit: "机器人训练", completedClass: "w-[26%]", progressClass: "w-[44%]", pendingClass: "w-[30%]", count: "3/8" },
  { unit: "设备维护", completedClass: "w-[18%]", progressClass: "w-[36%]", pendingClass: "w-[46%]", count: "2/7" },
  { unit: "运作分析", completedClass: "w-[32%]", progressClass: "w-[40%]", pendingClass: "w-[28%]", count: "4/8" },
]

export const unitCardItems: UnitCardItem[] = [
  {
    id: "unit-plan",
    title: "规划设计",
    meta: "包含 2 个子单元 · 4 个实训任务",
    rate: "68%",
    score: "82 分",
    toneClass: "bg-cyan-50 text-cyan-700",
    subUnits: [
      {
        id: "sub-plan-1",
        title: "需求分析与方案设计",
        meta: "归属 规划设计 · 2 个任务",
        stat: "28/32 人完成 · 平均分 85",
        warn: "未达标 1 人",
        tasks: [
          { id: "u1", title: "物流系统需求分析报告", meta: "完成 28/32 · 平均分 86", status: "已完成" },
          { id: "u2", title: "自动化方案设计与评审", meta: "完成 26/32 · 平均分 83", status: "进行中" },
        ],
      },
      {
        id: "sub-plan-2",
        title: "布局规划与仿真",
        meta: "归属 规划设计 · 2 个任务",
        stat: "24/32 人完成 · 平均分 79",
        warn: "未达标 2 人",
        tasks: [
          { id: "u3", title: "仓库布局规划设计", meta: "完成 25/32 · 平均分 81", status: "已完成" },
          { id: "u4", title: "分拣系统布局仿真", meta: "完成 22/32 · 平均分 77", status: "进行中" },
        ],
      },
    ],
  },
  {
    id: "unit-site",
    title: "场地部署",
    meta: "包含 2 个子单元 · 3 个实训任务",
    rate: "84%",
    score: "88 分",
    toneClass: "bg-purple-50 text-purple-600",
    subUnits: [
      {
        id: "sub-site-1",
        title: "实施准备与计划",
        meta: "归属 场地部署 · 1 个任务",
        stat: "32/32 人完成 · 平均分 90",
        warn: "未达标 0 人",
        tasks: [
          { id: "u5", title: "场地实施准备方案", meta: "完成 32/32 · 平均分 90", status: "已完成" },
        ],
      },
      {
        id: "sub-site-2",
        title: "设施与系统部署",
        meta: "归属 场地部署 · 2 个任务",
        stat: "27/32 人完成 · 平均分 86",
        warn: "未达标 1 人",
        tasks: [
          { id: "u6", title: "输送线系统部署", meta: "完成 28/32 · 平均分 88", status: "已完成" },
          { id: "u7", title: "分拣设备系统集成", meta: "完成 26/32 · 平均分 84", status: "进行中" },
        ],
      },
    ],
  },
  {
    id: "unit-device",
    title: "设备装调",
    meta: "包含 2 个子单元 · 3 个实训任务",
    rate: "76%",
    score: "80 分",
    toneClass: "bg-lime-50 text-lime-600",
    subUnits: [
      {
        id: "sub-device-1",
        title: "自动化设备装调",
        meta: "归属 设备装调 · 1 个任务",
        stat: "28/32 人完成 · 平均分 82",
        warn: "未达标 1 人",
        tasks: [
          { id: "u8", title: "输送线设备安装调试", meta: "完成 28/32 · 平均分 82", status: "已完成" },
        ],
      },
      {
        id: "sub-device-2",
        title: "具身智能设备装调",
        meta: "归属 设备装调 · 2 个任务",
        stat: "23/32 人完成 · 平均分 78",
        warn: "未达标 3 人",
        tasks: [
          { id: "u9", title: "机器人设备安装调试", meta: "完成 24/32 · 平均分 80", status: "已完成" },
          { id: "u10", title: "智能传感器安装调试", meta: "完成 22/32 · 平均分 76", status: "进行中" },
        ],
      },
    ],
  },
  {
    id: "unit-robot",
    title: "机器人训练",
    meta: "包含 2 个子单元 · 2 个实训任务",
    rate: "52%",
    score: "76 分",
    toneClass: "bg-blue-50 text-blue-700",
    subUnits: [
      {
        id: "sub-robot-1",
        title: "智能机械臂训练",
        meta: "归属 机器人训练 · 1 个任务",
        stat: "19/32 人完成 · 平均分 78",
        warn: "未达标 4 人",
        tasks: [
          { id: "u11", title: "机械臂抓取训练", meta: "完成 19/32 · 平均分 78", status: "进行中" },
        ],
      },
      {
        id: "sub-robot-2",
        title: "具身机器人训练",
        meta: "归属 机器人训练 · 1 个任务",
        stat: "17/32 人完成 · 平均分 74",
        warn: "未达标 5 人",
        tasks: [
          { id: "u12", title: "具身机器人搬运训练", meta: "完成 17/32 · 平均分 74", status: "进行中" },
        ],
      },
    ],
  },
  {
    id: "unit-maintain",
    title: "设备维护",
    meta: "包含 2 个子单元 · 2 个实训任务",
    rate: "45%",
    score: "72 分",
    toneClass: "bg-rose-50 text-rose-600",
    subUnits: [
      {
        id: "sub-maintain-1",
        title: "自动化设备维护",
        meta: "归属 设备维护 · 1 个任务",
        stat: "16/32 人完成 · 平均分 75",
        warn: "未达标 6 人",
        tasks: [
          { id: "u13", title: "自动化设备日常维护", meta: "完成 16/32 · 平均分 75", status: "进行中" },
        ],
      },
      {
        id: "sub-maintain-2",
        title: "具身智能设备维护",
        meta: "归属 设备维护 · 1 个任务",
        stat: "14/32 人完成 · 平均分 69",
        warn: "未达标 7 人",
        tasks: [
          { id: "u14", title: "具身机器人故障排查", meta: "完成 14/32 · 平均分 69", status: "进行中" },
        ],
      },
    ],
  },
  {
    id: "unit-analysis",
    title: "运作分析",
    meta: "包含 2 个子单元 · 2 个实训任务",
    rate: "61%",
    score: "81 分",
    toneClass: "bg-amber-50 text-amber-700",
    subUnits: [
      {
        id: "sub-analysis-1",
        title: "设备效能分析",
        meta: "归属 运作分析 · 1 个任务",
        stat: "21/32 人完成 · 平均分 83",
        warn: "未达标 2 人",
        tasks: [
          { id: "u15", title: "设备OEE分析报告", meta: "完成 21/32 · 平均分 83", status: "进行中" },
        ],
      },
      {
        id: "sub-analysis-2",
        title: "作业效能分析",
        meta: "归属 运作分析 · 1 个任务",
        stat: "19/32 人完成 · 平均分 79",
        warn: "未达标 3 人",
        tasks: [
          { id: "u16", title: "作业流程优化分析", meta: "完成 19/32 · 平均分 79", status: "进行中" },
        ],
      },
    ],
  },
]

export const boardRows: BoardRow[] = [
  {
    id: "group-1",
    label: "第一组",
    leaderOrGroup: "组长 张晓琳",
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "active" },
      { label: "4", state: "pending" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "57%",
    progressClass: "w-[57%]",
  },
  {
    id: "group-2",
    label: "第二组",
    leaderOrGroup: "组长 陈佳雯",
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "active" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "71%",
    progressClass: "w-[71%]",
  },
  {
    id: "group-3",
    label: "第三组",
    leaderOrGroup: "组长 王浩然",
    warning: true,
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "delayed" },
      { label: "3", state: "pending" },
      { label: "4", state: "pending" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "28%",
    progressClass: "w-[28%]",
  },
  {
    id: "group-4",
    label: "第四组",
    leaderOrGroup: "组长 刘宇飞",
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "completed" },
      { label: "5", state: "active" },
      { label: "总结", state: "pending" },
    ],
    progress: "85%",
    progressClass: "w-[85%]",
  },
  {
    id: "group-5",
    label: "第五组",
    leaderOrGroup: "组长 张伟",
    warning: true,
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "pending" },
      { label: "2", state: "delayed" },
      { label: "3", state: "pending" },
      { label: "4", state: "pending" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "28%",
    progressClass: "w-[28%]",
  },
  {
    id: "group-6",
    label: "第六组",
    leaderOrGroup: "组长 李明轩",
    dataMode: "group",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "completed" },
      { label: "5", state: "completed" },
      { label: "总结", state: "completed" },
    ],
    progress: "100%",
    progressClass: "w-full",
  },
  {
    id: "student-1",
    label: "张晓琳",
    leaderOrGroup: "远航小组",
    dataMode: "student",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "completed" },
      { label: "5", state: "active" },
      { label: "总结", state: "pending" },
    ],
    progress: "85%",
    progressClass: "w-[85%]",
  },
  {
    id: "student-2",
    label: "李思远",
    leaderOrGroup: "启航小组",
    dataMode: "student",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "active" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "71%",
    progressClass: "w-[71%]",
  },
  {
    id: "student-3",
    label: "王雅琪",
    leaderOrGroup: "智行小组",
    dataMode: "student",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "active" },
      { label: "4", state: "pending" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "57%",
    progressClass: "w-[57%]",
  },
  {
    id: "student-4",
    label: "刘子轩",
    leaderOrGroup: "启航小组",
    warning: true,
    dataMode: "student",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "delayed" },
      { label: "3", state: "pending" },
      { label: "4", state: "pending" },
      { label: "5", state: "pending" },
      { label: "总结", state: "pending" },
    ],
    progress: "28%",
    progressClass: "w-[28%]",
  },
  {
    id: "student-5",
    label: "陈佳雯",
    leaderOrGroup: "领航小组",
    dataMode: "student",
    steps: [
      { label: "理论", state: "completed" },
      { label: "1", state: "completed" },
      { label: "2", state: "completed" },
      { label: "3", state: "completed" },
      { label: "4", state: "completed" },
      { label: "5", state: "completed" },
      { label: "总结", state: "completed" },
    ],
    progress: "100%",
    progressClass: "w-full",
  },
]

const class2301Students: StudentRecord[] = [
  { id: "stu-1", name: "林一凡", account: "linyf2024001", studentId: "2024001", role: "组长", group: "远航小组", joined: "2026-02-15" },
  { id: "stu-2", name: "张晓琳", account: "zhangxl2024002", studentId: "2024002", role: "组长", group: "领航小组", joined: "2026-02-15" },
  { id: "stu-3", name: "陈佳雯", account: "chenjw2024003", studentId: "2024003", role: "组长", group: "智行小组", joined: "2026-02-16" },
  { id: "stu-4", name: "王浩然", account: "wanghr2024004", studentId: "2024004", role: "组长", group: "启航小组", joined: "2026-02-16" },
  { id: "stu-5", name: "李思远", account: "lisy2024005", studentId: "2024005", role: "组员", group: "远航小组", joined: "2026-02-18" },
  { id: "stu-6", name: "王雅琪", account: "wangyq2024006", studentId: "2024006", role: "组员", group: "智行小组", joined: "2026-02-18" },
  { id: "stu-7", name: "刘子轩", account: "liuzx2024007", studentId: "2024007", role: "组员", group: "启航小组", joined: "2026-02-20" },
  { id: "stu-8", name: "吴佳豪", account: "wujh2024008", studentId: "2024008", role: "组员", group: "领航小组", joined: "2026-02-20" },
]

export const classRecords: ClassRecord[] = [
  { id: "class-1", name: "物流工程 2301 班", description: "物流工程专业三年级", groups: ["全部学员", "远航小组", "领航小组", "智行小组", "启航小组"], students: class2301Students },
  {
    id: "class-2",
    name: "物流工程 2302 班",
    description: "物流工程专业三年级",
    groups: ["全部学员", "远航小组", "领航小组", "智行小组"],
    students: [
      { id: "stu-9", name: "赵明辉", account: "zhaomh2024011", studentId: "2024011", role: "组长", group: "远航小组", joined: "2026-02-15" },
      { id: "stu-10", name: "周文婷", account: "zhouwt2024012", studentId: "2024012", role: "组员", group: "远航小组", joined: "2026-02-17" },
      { id: "stu-11", name: "郑凯文", account: "zhengkw2024013", studentId: "2024013", role: "组员", group: "智行小组", joined: "2026-02-20" },
    ],
  },
  {
    id: "class-3",
    name: "物流工程 2303 班",
    description: "物流工程专业三年级",
    groups: ["全部学员", "领航小组", "智行小组"],
    students: [
      { id: "stu-12", name: "孙悦琳", account: "sunyl2024021", studentId: "2024021", role: "组长", group: "领航小组", joined: "2026-02-15" },
      { id: "stu-13", name: "郑凯", account: "zhengk2024022", studentId: "2024022", role: "组员", group: "智行小组", joined: "2026-02-18" },
    ],
  },
  {
    id: "class-4",
    name: "智慧物流 2301 班",
    description: "智慧物流专业二年级",
    groups: ["全部学员", "启航小组", "智行小组"],
    students: [
      { id: "stu-14", name: "何丽", account: "heli2024031", studentId: "2024031", role: "组长", group: "启航小组", joined: "2026-02-15" },
      { id: "stu-15", name: "曹磊", account: "caolei2024032", studentId: "2024032", role: "组员", group: "智行小组", joined: "2026-02-19" },
    ],
  },
]

export const enterpriseJobs = [
  { id: "job-a", name: "智能物流设备实施工程师", city: "上海", salary: "12-18K", tag: "热招", tagClass: "bg-emerald-50 text-emerald-600", coverage: "88%", match: "12 人" },
  { id: "job-b", name: "物流机器人装调工程师", city: "深圳", salary: "15-22K", tag: "急聘", tagClass: "bg-blue-50 text-blue-600", coverage: "76%", match: "8 人" },
  { id: "job-c", name: "智慧仓规划助理工程师", city: "杭州", salary: "10-15K", tag: "常规", tagClass: "bg-purple-50 text-purple-600", coverage: "82%", match: "6 人" },
]

export const enterpriseStudents: EnterpriseStudent[] = [
  {
    id: "ent-1",
    name: "林一凡",
    school: "物流工程 2301 班",
    status: "可招聘",
    role: "智慧物流设备实施工程师",
    match: "89%",
    matchTone: "high",
    skills: [
      { name: "场地部署", widthClass: "w-[88%]" },
      { name: "设备装调", widthClass: "w-[86%]" },
      { name: "运作分析", widthClass: "w-[74%]" },
    ],
  },
  {
    id: "ent-2",
    name: "陈佳雯",
    school: "物流工程 2301 班",
    status: "训练中",
    role: "物流机器人装调工程师",
    match: "78%",
    matchTone: "medium",
    skills: [
      { name: "机器人训练", widthClass: "w-[80%]" },
      { name: "设备装调", widthClass: "w-[75%]" },
      { name: "设备维护", widthClass: "w-[58%]" },
    ],
  },
  {
    id: "ent-3",
    name: "刘子轩",
    school: "物流工程 2302 班",
    status: "停滞预警",
    role: "智慧仓规划助理工程师",
    match: "58%",
    matchTone: "low",
    skills: [
      { name: "规划设计", widthClass: "w-[62%]" },
      { name: "设备维护", widthClass: "w-[44%]" },
      { name: "运作分析", widthClass: "w-[51%]" },
    ],
    warn: "连续 7 天无新训练记录，建议教师及时跟进。",
  },
]

export const enterprisePlans = [
  { id: "plan-1", title: "京东物流定向班", meta: "2026.09 开班 · 36 学员 · 企业导师 2 名", progress: "72%", progressClass: "w-[72%]", status: "进行中" },
  { id: "plan-2", title: "顺丰科技装调班", meta: "2026.10 筹备 · 24 学员 · 企业导师 1 名", progress: "48%", progressClass: "w-[48%]", status: "筹备中" },
  { id: "plan-3", title: "秋季企业招聘周", meta: "2026.11.15 · 预计开放 36 个岗位", progress: "已确认", progressClass: "w-full", status: "已确认" },
  { id: "plan-4", title: "智能仓储专场面试", meta: "2026.12.08 · 预计面试 42 人", progress: "已确认", progressClass: "w-full", status: "已确认" },
]

export const profileSummaryByClass: Record<string, { overall: string; excellent: string; pending: string; total: string }> = {
  全学院统计: { overall: "78%", excellent: "22", pending: "18", total: "116" },
  物流工程2301班: { overall: "78%", excellent: "6", pending: "4", total: "32" },
  物流工程2302班: { overall: "74%", excellent: "4", pending: "6", total: "28" },
  物流工程2303班: { overall: "81%", excellent: "7", pending: "3", total: "30" },
  智慧物流2301班: { overall: "76%", excellent: "5", pending: "5", total: "26" },
}

export const scatterPoints: ScatterPoint[] = [
  { 
    id: "p1", 
    name: "林一凡", 
    match: 88, 
    progress: 85, 
    level: "high", 
    group: "远航小组", 
    leftClass: "left-[78%]", 
    topClass: "top-[18%]",
    studentId: "lyf",
    lastTrained: "2026.06.22",
    rank: 4,
    skills: [
      { name: "规划设计", value: 85 },
      { name: "场地部署", value: 92 },
      { name: "设备装调", value: 88 },
      { name: "机器人训练", value: 72 },
      { name: "设备维护", value: 65 },
      { name: "运作分析", value: 78 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 92 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 88 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 85 },
    ]
  },
  { 
    id: "p2", 
    name: "王昕", 
    match: 92, 
    progress: 88, 
    level: "high", 
    group: "智行小组", 
    leftClass: "left-[84%]", 
    topClass: "top-[14%]",
    studentId: "wx",
    lastTrained: "2026.06.23",
    rank: 1,
    skills: [
      { name: "规划设计", value: 90 },
      { name: "场地部署", value: 92 },
      { name: "设备装调", value: 88 },
      { name: "机器人训练", value: 85 },
      { name: "设备维护", value: 80 },
      { name: "运作分析", value: 86 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 92 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 88 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 90 },
    ]
  },
  { 
    id: "p3", 
    name: "张明", 
    match: 89, 
    progress: 86, 
    level: "high", 
    group: "领航小组", 
    leftClass: "left-[80%]", 
    topClass: "top-[16%]",
    studentId: "zm",
    lastTrained: "2026.06.22",
    rank: 2,
    skills: [
      { name: "规划设计", value: 88 },
      { name: "场地部署", value: 85 },
      { name: "设备装调", value: 90 },
      { name: "机器人训练", value: 82 },
      { name: "设备维护", value: 76 },
      { name: "运作分析", value: 84 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 90 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 86 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 88 },
    ]
  },
  { 
    id: "p4", 
    name: "陈阳", 
    match: 85, 
    progress: 83, 
    level: "high", 
    group: "卓越小组", 
    leftClass: "left-[76%]", 
    topClass: "top-[20%]",
    studentId: "cy",
    lastTrained: "2026.06.20",
    rank: 3,
    skills: [
      { name: "规划设计", value: 86 },
      { name: "场地部署", value: 90 },
      { name: "设备装调", value: 82 },
      { name: "机器人训练", value: 78 },
      { name: "设备维护", value: 72 },
      { name: "运作分析", value: 80 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 88 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 84 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 86 },
    ]
  },
  { 
    id: "p5", 
    name: "刘洋", 
    match: 75, 
    progress: 72, 
    level: "medium", 
    group: "远航小组", 
    leftClass: "left-[67%]", 
    topClass: "top-[34%]",
    studentId: "ly",
    lastTrained: "2026.06.18",
    rank: 8,
    skills: [
      { name: "规划设计", value: 72 },
      { name: "场地部署", value: 78 },
      { name: "设备装调", value: 75 },
      { name: "机器人训练", value: 68 },
      { name: "设备维护", value: 62 },
      { name: "运作分析", value: 70 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 78 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 75 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 72 },
    ]
  },
  { 
    id: "p6", 
    name: "何丽", 
    match: 55, 
    progress: 52, 
    level: "low", 
    group: "拓界小组", 
    leftClass: "left-[43%]", 
    topClass: "top-[68%]",
    studentId: "hl",
    lastTrained: "2026.06.15",
    rank: 30,
    skills: [
      { name: "规划设计", value: 58 },
      { name: "场地部署", value: 62 },
      { name: "设备装调", value: 55 },
      { name: "机器人训练", value: 50 },
      { name: "设备维护", value: 45 },
      { name: "运作分析", value: 52 },
    ],
    records: [
      { title: "AGV 入库作业场景部署", unit: "场地部署", date: "2026.05.28", score: 62 },
      { title: "输送线 PLC 联调与测试", unit: "设备装调", date: "2026.05.12", score: 55 },
      { title: "智能仓效率优化报告", unit: "运作分析", date: "2026.04.26", score: 52 },
    ]
  },
];

export const positionCaps = [
  { name: "设备装调", weight: "32%", value: "84%", widthClass: "w-[84%]" },
  { name: "场地部署", weight: "24%", value: "79%", widthClass: "w-[79%]" },
  { name: "运作分析", weight: "18%", value: "72%", widthClass: "w-[72%]" },
  { name: "机器人训练", weight: "16%", value: "68%", widthClass: "w-[68%]" },
  { name: "设备维护", weight: "10%", value: "61%", widthClass: "w-[61%]" },
] as const
