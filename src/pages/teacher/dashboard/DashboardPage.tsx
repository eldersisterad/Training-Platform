import { Sparkles, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { classOptions } from "@/lib/teacher-data"
import { cn } from "@/lib/utils"
import { useTeacherPlatformOutlet } from "@/pages/teacher/useTeacherPlatformOutlet"

const activityToneMap = {
  upload: {
    icon: "↑",
    className: "text-[#0d9488] bg-[rgba(8,127,120,0.12)]",
  },
  score: {
    icon: "AI",
    className: "text-[#8978ff] bg-[rgba(137,120,255,0.12)]",
  },
  team: {
    icon: "组",
    className: "text-[#ff9f43] bg-[rgba(255,159,67,0.12)]",
  },
} as const

export default function DashboardPage() {
  const {
    currentClass,
    dashboardData,
    showInsight,
    handleNavigate,
    setCurrentClass,
    setShowInsight,
  } = useTeacherPlatformOutlet()

  const overallPercent = Number.parseInt(dashboardData.careerMatch.overall.replace("%", ""), 10) || 0
  const ringRadius = 50
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - overallPercent / 100)

  return (
    <div id="dashboard-view" className="space-y-0 bg-white pb-[54px]">
      {/* 英雄栏 */}
      <div className="hero-bar flex items-center justify-between py-3 pb-4 bg-white border-b border-[#eee]">
        <div className="hero-bar-left flex items-center gap-4">
          <Select value={currentClass} onValueChange={setCurrentClass}>
            <SelectTrigger className="hero-class-select sm:w-[220px] bg-[#fff] border border-[#dfe7e9] rounded-lg px-3.5 py-2 cursor-pointer text-[#102228] text-base font-semibold">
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
          <div className="hero-status flex items-center gap-1.5 text-sm text-[#6d7d83] whitespace-nowrap">
            <i className="inline-block h-[7px] w-[7px] rounded-full bg-[#0d9488] shadow-[0_0_0_3px_rgba(34,211,197,0.15)]"></i>
            运行正常
          </div>
        </div>
        <div className="hero-bar-right flex items-center gap-2.5 flex-shrink-0">
          <Button variant="outline" onClick={() => handleNavigate("teacher")} className="hero-outline-btn inline-flex items-center justify-center gap-1.5 border border-[#22d3c5] rounded-lg bg-[#fff] px-[18px] py-2 text-sm font-semibold text-[#22d3c5] cursor-pointer whitespace-nowrap transition-all">
            查看训练情况
          </Button>
          <Button onClick={() => handleNavigate("profile")} className="primary-button inline-flex items-center justify-center gap-1.5 border-0 rounded-lg bg-[#0d9488] px-[18px] py-2 text-sm font-bold text-[#fff] cursor-pointer whitespace-nowrap shadow-[0_3px_10px_rgba(8,127,120,0.18)] transition-all">
            查看能力报告
          </Button>
        </div>
      </div>

      {/* AI 学情洞察卡片 */}
      {showInsight ? (
        <div className="ai-insight-card mt-6 flex items-start gap-3.5 px-5 py-4 bg-gradient-to-br from-[#f0f9ff] via-[#fdf4ff] to-[#f0fdf4] border border-[#dbeafe] rounded-xl relative animate-[fade_0.35s_ease]">
          <div className="ai-insight-icon flex-shrink-0 text-2xl leading-none mt-0.5">🤖</div>
          <div className="ai-insight-body flex-1 min-w-0">
            <div className="ai-insight-head flex items-center gap-2.5 mb-2">
              <strong className="text-sm font-bold text-[#102228]">AI 学情洞察</strong>
              <span className="ai-insight-tag inline-block px-2.5 py-1 text-xs font-bold text-[#0d9488] bg-[rgba(8,127,120,0.1)] rounded-full">本周</span>
            </div>
            <p className="ai-insight-text m-0 text-sm leading-7 text-[#6d7d83]">
              {dashboardData.insight}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowInsight(false)}
            className="ai-insight-close absolute top-3 right-3.5 w-6 h-6 grid place-items-center border-0 rounded-md bg-transparent text-[#8fa2a7] text-sm cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowInsight(true)}
          className="mt-6 rounded-lg border border-dashed border-[#dfe7e9] bg-[#f3f6f8] px-4 py-3 text-sm text-[#6d7d83] transition-colors"
        >
          展开 AI 学情洞察
        </button>
      )}

      {/* 指标卡片网格 */}
      <div className="metrics-grid mt-7 grid grid-cols-4 gap-4">
        {dashboardData.metrics.map((metric, index) => (
        <Card key={metric.label} className="panel bg-white border border-[#dfe7e9] rounded-xl shadow-[0_4px_12px_rgba(20,50,57,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(20,50,57,0.08)] hover:border-[#d1d9e6]">
            <div className="metric-card relative min-h-[100px] p-5 overflow-hidden">
              <div className="metric-head flex items-center gap-2">
                <div className={cn("metric-icon grid place-items-center w-7 h-7 rounded-lg text-xs font-bold", 
                  index === 0 ? "text-[#0d9488] bg-[#eff6ff]" : 
                  index === 1 ? "text-[#22d3c5] bg-[#f0fdf4]" : 
                  index === 2 ? "text-[#0d9488] bg-[#f5f3ff]" : 
                  "text-[#ff9f43] bg-[#fff7ed]"
                )}>
                  {metric.icon}
                </div>
                <strong className="text-xs font-semibold text-[#6d7d83]">{metric.label}</strong>
                {metric.change ? (
                  <small className="ml-auto text-[#6d7d83] text-xs">
                    <em className="not-italic text-[#0d9488]">{metric.change}</em>
                  </small>
                ) : null}
              </div>
              <div className="metric-value mt-3.75 text-3xl font-bold tracking-[-0.04em]">
                <span>{metric.value}</span>
                {metric.unit ? <span className="text-sm font-semibold text-[#6d7d83]">{metric.unit}</span> : null}
              </div>
              {metric.detail ? (
                <div className="progress mt-[13px] overflow-hidden h-1.5 rounded-lg bg-[#f3f4f6]">
                  <i className="block h-full bg-gradient-to-r from-[#22d3c5] to-[#0d9488] rounded-lg"></i>
                </div>
              ) : null}
              {metric.actionLabel && metric.actionView ? (
                <button
                  type="button"
                  onClick={() => handleNavigate(metric.actionView!)}
                  className="metric-card-btn inline-flex items-center gap-1 mt-2.5 px-3 py-1.25 border border-[#0d9488] bg-[rgba(59,130,246,0.06)] text-[#0d9488] rounded-md text-xs font-semibold cursor-pointer transition-all"
                >
                  {metric.actionLabel}
                </button>
              ) : null}
            </div>
          </Card>
        ))}
      </div>

      {/* 能力热区和人岗匹配面板网格 */}
      <div className="dashboard-grid mt-8 grid grid-cols-[minmax(0,1.6fr)_minmax(340px,0.9fr)] gap-6 items-stretch">
        {/* 能力热区面板 */}
        <Card className="panel capability-panel overflow-hidden rounded-2xl border border-[#dfe7e9] bg-[linear-gradient(180deg,#fff,#f3f6f8)] p-6 shadow-[0_4px_12px_rgba(20,50,57,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(20,50,57,0.08)]">
          <CardHeader className="panel-head flex items-start justify-between border-b-0 p-0">
            <div>
              <span className="block text-[10px] font-bold tracking-[0.1em] text-[#6d7d83]">ENGINEERING MAP</span>
              <CardTitle className="text-base tracking-[-0.02em] text-[#102228]">{dashboardData.capabilitiesTitle}</CardTitle>
              <span className="text-[#8fa2a7] text-xs">{dashboardData.capabilitiesSubtitle || "6 个能力单元热区与 AI 教学诊断入口"}</span>
            </div>
            <Button variant="outline" onClick={() => handleNavigate("map")} className="outline-button inline-flex items-center justify-center gap-1.5 border border-[#dfe7e9] rounded-lg bg-[#fff] px-5 py-[13px] text-sm font-semibold text-[#102228] cursor-pointer whitespace-nowrap transition-all">
              查看完整工程地图
            </Button>
          </CardHeader>
          <CardContent className="capability-list mt-5 flex flex-1 flex-col justify-center p-0 px-2">
            {dashboardData.capabilities.map((item, index) => (
              <div key={item.id} className="capability-row mt-[10px] grid min-h-16 grid-cols-[220px_1fr_40px_auto] items-center gap-4 rounded-xl border border-[#f3f4f6] bg-[#fff] px-[14px] py-3 shadow-[0_2px_12px_rgba(8,127,120,0.06)] transition-all hover:translate-x-1 hover:shadow-[0_6px_20px_rgba(8,127,120,0.08)]">
                <div className="cap-label flex items-center gap-3.5">
                  <div className="cap-number grid place-items-center w-8 h-8 text-[#0d9488] bg-[#e6faf8] rounded-lg text-xs font-bold">
                    {(index + 1).toString().padStart(2, "0")}
                  </div>
                  <div>
                    <strong className="block text-xs font-semibold text-[#102228]">{item.name}</strong>
                    <small className="mt-[3px] block text-xs tracking-[0.03em] text-[#6d7d83]">{item.subtitle}</small>
                  </div>
                </div>
                <div className="cap-track relative h-2 bg-[#f3f4f6] rounded-full overflow-hidden">
                  <i className="absolute inset-0 right-auto h-full bg-gradient-to-r from-[#0d9488] to-[#22d3c5] rounded-full" style={{ width: `${item.percent}%` }}></i>
                </div>
                <strong className="text-xs font-semibold text-right text-[#6d7d83]">{item.percent}%</strong>
                {item.isLowest ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate("teacher")}
                    className="ai-diagnose-btn ml-1 grid h-[30px] w-[30px] flex-shrink-0 place-items-center rounded-lg border-0 bg-[rgba(245,158,11,0.12)] text-base text-[#d97706] cursor-pointer transition-all hover:bg-[rgba(245,158,11,0.2)] hover:scale-[1.1] hover:shadow-[0_0_0_3px_rgba(245,158,11,0.15)]"
                  >
                    <Sparkles className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 人岗匹配面板 */}
        <div className="space-y-6">
          <Card className="panel rounded-[14px] border border-[#dfe7e9] bg-white p-6 shadow-[0_4px_12px_rgba(20,50,57,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(20,50,57,0.08)]">
            <CardHeader className="panel-head flex items-start justify-between border-b-0 p-0">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.1em] text-[#6d7d83]">CAREER MATCH DASHBOARD</span>
                <CardTitle className="text-base tracking-[-0.02em] text-[#102228]">班级人岗匹配度</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="career-dashboard-panel flex flex-1 flex-col p-0">
              <div className="cdp-chart mt-[14px] flex flex-shrink-0 gap-4 border-b border-[#dfe7e9] pb-[14px]">
                <div className="cdp-ring relative h-[110px] w-[110px] flex-shrink-0">
                  <svg viewBox="0 0 120 120" className="h-full w-full">
                    <circle cx="60" cy="60" r={ringRadius} fill="none" stroke="#f0f0f0" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke="#0d9488"
                      strokeWidth="8"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="cdp-ring-value absolute inset-0 flex flex-col items-center justify-center">
                    <strong className="text-[22px] font-extrabold text-[#0d9488]">{dashboardData.careerMatch.overall}</strong>
                    <span className="mt-0.5 text-[9px] text-[#6d7d83]">整体匹配度</span>
                  </div>
                </div>
                <div className="cdp-list flex-1 flex flex-col justify-center gap-2">
                  {dashboardData.careerMatch.roles.map((role) => (
                    <div key={role.name} className={cn("cdp-item flex items-center gap-1.5", role.active ? "active" : "")}>
                      <div className="cdp-dot w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: role.color }}></div>
                      <div className="cdp-name w-[90px] flex-shrink-0 overflow-hidden text-ellipsis whitespace-nowrap text-[10px] text-[#102228]">{role.name}</div>
                      <div className="cdp-bar h-[5px] flex-1 overflow-hidden rounded-lg bg-[#f0f0f0]">
                        <i className="block h-full rounded-lg transition-[width_0.5s_ease]" style={{ backgroundColor: role.color, width: `${role.percent}%` }}></i>
                      </div>
                      <div className="cdp-val w-[30px] text-right text-[10px] font-semibold text-[#6d7d83]">{role.percent}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="cdp-footer flex gap-3 border-b border-[#dfe7e9] px-0 py-3">
                <div className="cdp-footer-item flex-1 text-center">
                  <strong className="block text-xs text-[#6d7d83] font-normal mb-0.5">最适配岗位</strong>
                  <span className="text-sm font-bold text-[#102228]">{dashboardData.careerMatch.bestRole}</span>
                </div>
                <div className="cdp-footer-item flex-1 text-center">
                  <strong className="block text-xs text-[#6d7d83] font-normal mb-0.5">能力缺口</strong>
                  <span className="text-sm font-bold text-[#102228]">{dashboardData.careerMatch.gapCount}</span>
                </div>
                <div className="cdp-footer-item flex-1 text-center">
                  <strong className="block text-xs text-[#6d7d83] font-normal mb-0.5">覆盖学生</strong>
                  <span className="text-sm font-bold text-[#102228]">{dashboardData.careerMatch.coveredCount}</span>
                </div>
              </div>
              <div className="cdp-recruit mt-[14px]">
                <strong className="cdp-recruit-label text-xs font-semibold text-[#6d7d83] uppercase tracking-[0.04em]">推荐岗位招聘信息</strong>
                <div className="cdp-recruit-list mt-2 flex flex-col gap-2">
                  {dashboardData.careerMatch.recommendedJobs?.map((job, i) => (
                    <div key={i} className="cdp-recruit-item flex items-center gap-2.5 px-3.5 py-2.5 bg-[#fafbfb] border border-[#eaedee] rounded-lg transition-colors hover:border-[#d1d5db] hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                      <div className="cdp-recruit-icon text-base flex-shrink-0">🏢</div>
                      <div className="flex-1 min-w-0">
                        <strong className="block text-xs font-semibold text-[#102228]">{job.title}</strong>
                        <span className="cdp-recruit-company block text-xs text-[#6d7d83] mt-0.25">{job.company}</span>
                      </div>
                      <span className="cdp-recruit-match px-2 py-0.5 bg-[rgba(8,127,120,0.1)] text-[#0d9488] rounded-md text-xs font-bold flex-shrink-0">匹配 {job.match}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="lower-grid mt-8 grid grid-cols-[1.4fr_1fr] gap-6">
        <Card className="panel rounded-[14px] border border-[#dfe7e9] bg-white p-6 shadow-[0_4px_12px_rgba(20,50,57,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(20,50,57,0.08)]">
          <CardHeader className="panel-head flex items-start justify-between border-b-0 p-0">
            <div>
              <span className="block text-[10px] font-bold tracking-[0.1em] text-[#6d7d83]">RECENT ACTIVITY</span>
              <CardTitle className="text-base tracking-[-0.02em] text-[#102228]">{dashboardData.activitiesTitle}</CardTitle>
            </div>
            <button type="button" className="more-button border-0 bg-transparent text-[11px] font-semibold text-[#0d9488]">
              •••
            </button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="activity-list mt-4">
              {dashboardData.activities.map((activity) => {
                const tone = activityToneMap[activity.tone]

                return (
                  <div key={activity.id} className="activity grid grid-cols-[38px_1fr_auto] items-center gap-3 border-t border-[#dfe7e9] py-3.5">
                    <span className={cn("activity-icon grid h-[34px] w-[34px] place-items-center rounded-[10px] text-[11px] font-bold", tone.className)}>
                      {tone.icon}
                    </span>
                    <div>
                      <b className="block text-xs font-semibold text-[#102228]">{activity.title}</b>
                      <small className="mt-1 block text-[11px] text-[#6d7d83]">{activity.task}</small>
                    </div>
                    <time className="text-[11px] text-[#6d7d83]">{activity.time}</time>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="panel active-task-card rounded-[14px] border border-[#dfe7e9] bg-white p-[22px] shadow-[0_4px_12px_rgba(20,50,57,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(20,50,57,0.08)]">
          <CardHeader className="panel-head flex items-start justify-between border-b-0 p-0">
            <div>
              <span className="block text-[10px] font-bold tracking-[0.1em] text-[#6d7d83]">ONGOING TASK</span>
              <CardTitle className="text-base tracking-[-0.02em] text-[#102228]">{dashboardData.currentTaskTitle}</CardTitle>
            </div>
            <Badge className="live-pill inline-block rounded-xl bg-[#0d9488] px-2.5 py-1.5 text-xs font-semibold text-[#fff] shadow-[0_2px_8px_rgba(13,148,136,0.3)]">
              跟进中
            </Badge>
          </CardHeader>
          <CardContent className="active-task p-0">
            <div className="task-cover relative mt-1 h-[110px] overflow-hidden rounded-xl border border-[#dfe7e9] bg-gradient-to-br from-[#f3f6f8] to-[#fff]">
              <div className="task-cover-grid absolute inset-[30%_-10%_-40%] bg-[linear-gradient(rgba(8,127,120,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(8,127,120,0.08)_1px,transparent_1px)] bg-[size:24px_24px] [transform:perspective(250px)_rotateX(55deg)]"></div>
              <div className="agv-mini absolute right-[38px] top-[40px] h-[38px] w-20 rounded-[6px_6px_12px_12px] border border-[#0d9488] bg-[#fff] shadow-[0_2px_8px_rgba(8,127,120,0.15)] [transform:skewY(-5deg)]">
                <div className="absolute left-5 top-[-14px] h-[17px] w-[39px] border border-[#dfe7e9] bg-[#f3f6f8]"></div>
                <span className="absolute left-[9px] top-[9px] h-[5px] w-[5px] rounded-full bg-[#0d9488] shadow-[0_0_7px_#0d9488]"></span>
              </div>
              <div className="task-cover-label absolute left-2.5 top-2.5 rounded bg-[rgba(8,127,120,0.1)] px-2 py-1 text-[9px] font-semibold text-[#0d9488]">
                智能物流设备实施工程师
              </div>
            </div>
            <h3 className="mt-4 text-base font-semibold leading-6 text-[#102228]">AGV 入库作业场景部署与调试</h3>
            <div className="task-meta flex gap-4 text-xs text-[#6d7d83]">
              <span>4 学时</span>
              <span>32 人参与</span>
            </div>
            <div className="step-summary mt-4 border-t border-[#dfe7e9] pt-3.5">
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-[#6d7d83]">任务进度</span>
                <span className="font-semibold text-[#102228]">57%</span>
              </div>
              <Progress value={57} className="h-1.5 bg-[#f3f4f6]" />
            </div>
          </CardContent>
          <CardFooter className="border-t-0 bg-transparent p-0 pt-4">
            <Button className="primary-button full w-full" onClick={() => handleNavigate("workbench")}>
              进入任务工作台
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
