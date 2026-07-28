import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-100 px-4">
      <div className="w-full max-w-md rounded-2xl border border-border-100 bg-card p-8 text-center shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-text-400">404</p>
        <h1 className="mt-4 text-3xl font-bold text-text-900">页面不存在</h1>
        <p className="mt-3 text-sm leading-6 text-text-500">
          当前地址没有对应页面，你可以返回教师端首页继续浏览，或进入设计库查看基础组件与设计规范。
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to="/">返回首页</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/design">查看设计库</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
