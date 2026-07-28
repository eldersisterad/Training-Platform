import { Menu, Search, X } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface LayoutNavItem {
  id: string
  label: string
  icon: string
  badge?: string
  dot?: boolean
}

interface LayoutProps {
  currentView: string
  breadcrumb: string
  navItems: LayoutNavItem[]
  onNavigate: (view: string) => void
  mobileOpen: boolean
  onToggleMobile: () => void
  onCloseMobile: () => void
  children: ReactNode
  floatingAssistant?: ReactNode
}

export default function Layout({
  currentView,
  breadcrumb,
  navItems,
  onNavigate,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
  children,
  floatingAssistant,
}: LayoutProps) {
  return (
    <div className="min-h-screen">
      {/* 移动端侧边栏覆盖层 */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onCloseMobile}
      />
      
      <div className="min-h-screen grid grid-cols-[248px_1fr]">
        {/* 侧边栏 - 宽度 248px */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col overflow-y-auto border-r border-white/10 bg-[#0c2026] px-4 py-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="mb-6 flex items-center justify-between lg:block">
            <div className="flex items-center gap-3 px-2 pb-6">
              <div className="brand-mark relative h-9 w-9 transform -rotate-8">
                <div className="absolute left-1 top-0.5 h-1.5 w-6 rounded bg-[#22d3c5] -skew-x-[22deg]"></div>
                <div className="absolute left-0.5 top-3 h-1.5 w-7 rounded bg-[#b9f34a] -skew-x-[22deg]"></div>
                <div className="absolute left-1.5 top-5.5 h-1.5 w-5 rounded bg-[#0d9488] -skew-x-[22deg]"></div>
              </div>
              <div>
                <strong className="block text-white text-lg font-bold">智慧物流工程师训练平台</strong>
              </div>
            </div>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
              onClick={onCloseMobile}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* 导航菜单 */}
          <nav className="main-nav flex flex-col gap-1.5 mt-2 px-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id)
                  onCloseMobile()
                }}
                className={cn(
                  "nav-item relative flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors",
                  currentView === item.id
                    ? "text-white bg-white/[0.15] font-semibold"
                    : "text-white/70 bg-transparent hover:bg-white/[0.08] hover:text-white"
                )}
              >
                {currentView === item.id && (
                  <span className="absolute left-[-16px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-[#22d3c5]"></span>
                )}
                <span
                  className={cn(
                    "inline-flex h-5 w-5 items-center justify-center text-base",
                    currentView === item.id ? "text-[#22d3c5]" : ""
                  )}
                >
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                <span className="ml-auto flex items-center gap-2">
                  {item.dot ? <span className="h-[7px] w-[7px] rounded-full bg-[#0d9488] shadow-[0_0_0_4px_rgba(67,160,71,0.15)]" /> : null}
                  {item.badge ? (
                    <span className={cn("text-xs", currentView === item.id ? "text-[#22d3c5] font-bold" : "text-[#6d7d83]")}>
                      {item.badge}
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
          </nav>

          {/* 侧边栏底部 */}
          <div className="mt-auto pt-6">
            <div className="center-selector px-2 pt-4 border-t border-white/10">
              <button className="center-button w-full grid grid-cols-[34px_1fr_auto] gap-2 items-center mt-2 px-2 py-2.5 text-left border border-white/10 rounded-lg bg-white/[0.04]">
                <span className="center-icon inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-[#22d3c5] text-[#092226] font-extrabold text-sm">教</span>
                <span className="min-w-0">
                  <strong className="block text-white text-xs font-semibold truncate">长风智慧物流训练中心</strong>
                  <small className="block text-[#789097] text-xs mt-1 truncate">教师工作空间 · 2026 春季</small>
                </span>
                <i className="not-italic text-white/40 text-sm">⌄</i>
              </button>
            </div>
          </div>
        </aside>

        {/* 主内容区 */}
        <div className="min-w-0 bg-[#f3f6f8]">
          {/* 顶部栏 - 高度64px */}
          <header className="topbar sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#dfe7e9] bg-white px-6">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="lg:hidden"
                onClick={onToggleMobile}
              >
                <Menu className="h-4 w-4" />
              </Button>
              <div className="breadcrumb flex items-center gap-2 text-sm">
                <span className="text-[#6d7d83]">教师训练端</span>
                <strong className="text-[#dfe7e9]">/</strong>
                <strong className="text-[#102228]">{breadcrumb}</strong>
              </div>
            </div>

            <div className="topbar-actions flex items-center gap-3">
              <Button type="button" variant="ghost" size="icon">
                <Search className="h-4 w-4" />
              </Button>
              <button
                type="button"
                className="relative inline-flex h-[34px] w-[34px] items-center justify-center rounded text-xl bg-transparent border-0 cursor-pointer"
              >
                <span className="text-xl">♢</span>
                <i className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#ef4444] border-2 border-white"></i>
              </button>
              <div className="user flex items-center gap-2.5 pl-1.5">
                <div className="avatar inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-gradient-to-br from-[#22d3c5] to-[#0d9488] text-white font-bold">周</div>
                <div>
                  <strong className="block text-xs font-semibold text-[#102228]">周启明</strong>
                  <small className="block mt-0.5 text-[#6d7d83] text-xs">物流工程专业教师</small>
                </div>
                <span className="text-[#6d7d83]">⌄</span>
              </div>
            </div>
          </header>

          {/* 主内容区 */}
          <main className="view active block px-[34px] py-[28px]">{children}</main>
        </div>
      </div>
      {floatingAssistant}
    </div>
  )
}
