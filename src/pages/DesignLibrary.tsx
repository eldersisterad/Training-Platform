
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

export default function DesignLibrary() {
  const [activeSection, setActiveSection] = useState('colors')
  const [loading, setLoading] = useState(false)
  const [selectedClass, setSelectedClass] = useState('logistics-2301')

  const navItems = [
    { id: 'colors', label: '色彩系统' },
    { id: 'typography', label: '排版规范' },
    { id: 'shadows', label: '阴影系统' },
    { id: 'spacing', label: '间距系统' },
    { id: 'buttons', label: '按钮' },
    { id: 'inputs', label: '表单输入' },
    { id: 'select', label: '下拉选择' },
    { id: 'checkbox', label: '复选框' },
    { id: 'radio', label: '单选框' },
    { id: 'switch', label: '开关' },
    { id: 'badges', label: '徽章' },
    { id: 'avatars', label: '头像' },
    { id: 'progress', label: '进度条' },
    { id: 'skeleton', label: '骨架屏' },
    { id: 'separator', label: '分隔线' },
    { id: 'cards', label: '卡片' },
    { id: 'alert-dialog', label: '弹窗' },
    { id: 'empty', label: '空状态' },
    { id: 'table', label: '表格' },
    { id: 'pagination', label: '分页' },
  ]

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  const handleLoadingClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-bg-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* 头部 */}
        <header className="bg-card rounded-lg shadow-sm p-6 mb-8 border-b-4 border-primary-500">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text-900">
                🎨 Design Library
                <span className="block text-sm md:text-base font-normal text-text-500 mt-1">
                  智慧物流工程师训练平台 · 教师端
                </span>
              </h1>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Badge variant="secondary">v4.0</Badge>
              <Badge variant="outline">shadcn 兼容</Badge>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边导航 */}
          <aside className="lg:col-span-1">
            <nav className="bg-card rounded-lg shadow-sm p-4 sticky top-4 max-h-[calc(100vh-120px)] overflow-y-auto">
              <div className="text-xs font-bold text-text-400 uppercase tracking-wider mb-3 px-2">
                设计令牌
              </div>
              {navItems.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary-50 text-primary-700 font-medium border-l-3 border-primary-500'
                      : 'text-text-500 hover:bg-bg-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="text-xs font-bold text-text-400 uppercase tracking-wider my-3 px-2">
                基础组件
              </div>
              {navItems.slice(4, 15).map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary-50 text-primary-700 font-medium border-l-3 border-primary-500'
                      : 'text-text-500 hover:bg-bg-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="text-xs font-bold text-text-400 uppercase tracking-wider my-3 px-2">
                组合组件
              </div>
              {navItems.slice(15).map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary-50 text-primary-700 font-medium border-l-3 border-primary-500'
                      : 'text-text-500 hover:bg-bg-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* 主要内容 */}
          <main className="lg:col-span-3 space-y-8">
            
            {/* 色彩系统 */}
            <section id="colors" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🎨 色彩系统
                  <span className="text-xs font-mono text-text-400 bg-card px-2 py-1 rounded border border-border-100">
                    基于 #087f78
                  </span>
                </h2>
              </div>
              <div className="p-6 space-y-8">
                {/* 主色色阶 */}
                <div>
                  <h3 className="text-base font-semibold text-text-700 mb-4">主色色阶</h3>
                  <div className="space-y-2">
                    {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => (
                      <div key={n} className={`flex items-center gap-4 ${n === 500 ? 'bg-primary-50 p-2 rounded-md' : ''}`}>
                        <span className="w-20 text-xs font-mono text-text-500">--primary-{n}</span>
                        <div 
                          className="h-8 flex-1 rounded-md" 
                          style={{ backgroundColor: `var(--primary-${n})` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 核心语义色 */}
                <div>
                  <h3 className="text-base font-semibold text-text-700 mb-4">核心语义色</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { name: 'primary', var: '--primary', label: '主色' },
                      { name: 'success', var: '--success', label: '成功' },
                      { name: 'warning', var: '--warning', label: '警告' },
                      { name: 'info', var: '--info', label: '信息' },
                      { name: 'destructive', var: '--destructive', label: '危险' },
                      { name: 'background', var: '--background', label: '背景' },
                      { name: 'foreground', var: '--foreground', label: '前景' },
                      { name: 'muted', var: '--muted', label: '弱化' },
                    ].map((color) => (
                      <div key={color.name} className="rounded-lg overflow-hidden border border-border-100 shadow-xs hover:shadow-sm transition-shadow">
                        <div 
                          className="h-14" 
                          style={{ backgroundColor: `var(${color.var})` }}
                        />
                        <div className="p-3 bg-bg-50">
                          <p className="font-semibold text-sm">{color.label}</p>
                          <p className="text-xs font-mono text-text-500">{color.var}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 辅助色 */}
                <div>
                  <h3 className="text-base font-semibold text-text-700 mb-4">辅助色系</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {[
                      { name: 'blue', label: '蓝色', shades: [50, 500, 700] },
                      { name: 'amber', label: '琥珀', shades: [50, 500, 700] },
                      { name: 'purple', label: '紫色', shades: [50, 500, 600] },
                      { name: 'lime', label: '青柠', shades: [50, 500, 600] },
                      { name: 'emerald', label: '翠绿', shades: [50, 500, 600] },
                      { name: 'rose', label: '玫瑰', shades: [50, 500, 600] },
                    ].map((color) => (
                      <div key={color.name} className="space-y-1">
                        <p className="text-sm font-medium text-text-600">{color.label}</p>
                        {color.shades.map((shade) => (
                          <div key={shade} className="flex items-center gap-2">
                            <div 
                              className="w-8 h-8 rounded-md" 
                              style={{ backgroundColor: `var(--${color.name}-${shade})` }}
                            />
                            <span className="text-xs font-mono text-text-400">{shade}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 中性色 */}
                <div>
                  <h3 className="text-base font-semibold text-text-700 mb-4">中性色阶</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => (
                      <div key={n} className="space-y-1">
                        <div 
                          className="w-full h-12 rounded-md border border-border-100"
                          style={{ backgroundColor: `var(--text-${n})` }}
                        />
                        <p className="text-xs font-mono text-text-500">text-{n}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 排版规范 */}
            <section id="typography" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📝 排版规范
                </h2>
              </div>
              <div className="p-6 space-y-8">
                <div>
                  <h3 className="text-base font-semibold text-text-700 mb-4">字号体系</h3>
                  <div className="space-y-4">
                    {[
                      { size: 'text-3xl', px: '32px', usage: '大标题' },
                      { size: 'text-2xl', px: '28px', usage: '页面标题' },
                      { size: 'text-xl', px: '24px', usage: '区块标题' },
                      { size: 'text-lg', px: '20px', usage: '卡片标题' },
                      { size: 'text-md', px: '16px', usage: '面板标题' },
                      { size: 'text-base', px: '14px', usage: '正文默认' },
                      { size: 'text-sm', px: '12px', usage: '辅助文字' },
                      { size: 'text-xs', px: '10px', usage: '标签/元信息' },
                    ].map(({ size, px, usage }) => (
                      <div key={size} className="flex items-center gap-6 border-b border-border-100 pb-3 last:border-0">
                        <span className="w-24 text-xs font-mono text-text-500">{size}</span>
                        <span className="w-20 text-xs font-mono text-text-400">{px}</span>
                        <span className={`${size} font-medium text-text-700`}>
                          智慧物流 {usage}
                        </span>
                        <span className="ml-auto text-xs text-text-500">{usage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 阴影系统 */}
            <section id="shadows" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  💫 阴影系统
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {['xs', 'sm', '', 'md', 'lg', 'xl', 'primary'].map((shadow) => (
                    <div key={shadow} className="space-y-2">
                      <div 
                        className={`h-20 rounded-lg bg-card border border-border-100 shadow${shadow ? '-' + shadow : ''}`}
                      />
                      <p className="text-xs font-mono text-text-500">shadow{shadow ? '-' + shadow : ''}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 间距系统 */}
            <section id="spacing" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📏 间距系统
                </h2>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-4 items-end">
                  {[1, 2, 3, 4, 6, 8, 12].map((n) => (
                    <div key={n} className="flex flex-col items-center gap-2">
                      <div 
                        className="bg-primary-500 rounded-sm"
                        style={{ width: `${n * 4}px`, height: `${n * 4}px` }}
                      />
                      <span className="text-xs font-mono text-text-500">{n * 4}px</span>
                      <span className="text-xs text-text-400">space-{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 按钮 */}
            <section id="buttons" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🔘 按钮
                </h2>
              </div>
              <div className="p-6 space-y-8">
                {/* 变体 */}
                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">变体</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </div>

                {/* 尺寸 */}
                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">尺寸</h3>
                  <div className="flex flex-wrap gap-3 items-center">
                    <Button size="sm">Small</Button>
                    <Button>Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon">
                      <span className="w-4 h-4">🔍</span>
                    </Button>
                  </div>
                </div>

                {/* 状态 */}
                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">状态</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button disabled>Disabled</Button>
                    <Button loading={loading} onClick={handleLoadingClick}>
                      {loading ? 'Loading' : 'Click to Load'}
                    </Button>
                  </div>
                </div>
              </div>
            </section>

            {/* 表单输入 */}
            <section id="inputs" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📝 表单输入
                </h2>
              </div>
              <div className="p-6 space-y-6 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱地址</Label>
                  <Input id="email" type="email" placeholder="name@example.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="disabled">禁用状态</Label>
                  <Input id="disabled" disabled placeholder="Disabled" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="error">错误状态</Label>
                  <Input id="error" variant="error" placeholder="Error state" />
                  <span className="text-xs text-destructive">请填写正确的格式</span>
                </div>



                <div className="space-y-2">
                  <Label htmlFor="bio">个人简介</Label>
                  <Textarea id="bio" placeholder="Tell us about yourself" />
                </div>
              </div>
            </section>

            <section id="select" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  ⌄ 下拉选择
                </h2>
              </div>
              <div className="p-6 space-y-6 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="class-select-trigger">班级选择</Label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger id="class-select-trigger">
                      <SelectValue placeholder="请选择班级" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全学院统计</SelectItem>
                      <SelectItem value="logistics-2301">物流工程2301班</SelectItem>
                      <SelectItem value="logistics-2302">物流工程2302班</SelectItem>
                      <SelectItem value="smart-2301">智慧物流2301班</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>禁用状态</Label>
                  <Select disabled defaultValue="disabled">
                    <SelectTrigger>
                      <SelectValue placeholder="不可操作" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="disabled">不可操作</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* 复选框 */}
            <section id="checkbox" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  ☑️ 复选框
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms">接受服务条款</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="newsletter" defaultChecked />
                  <Label htmlFor="newsletter">订阅新闻通讯</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="disabled-check" disabled />
                  <Label htmlFor="disabled-check" className="text-text-400">禁用选项</Label>
                </div>
              </div>
            </section>

            {/* 单选框 */}
            <section id="radio" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🔘 单选框
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex flex-col space-y-3">
                  <p className="text-sm font-medium text-text-600">选择主题</p>
                  <RadioGroup defaultValue="light" className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="light" id="light" />
                      <Label htmlFor="light">浅色模式</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="dark" id="dark" />
                      <Label htmlFor="dark">深色模式</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="system" id="system" />
                      <Label htmlFor="system">跟随系统</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </section>

            {/* 开关 */}
            <section id="switch" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🔛 开关
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch defaultChecked />
                    <Label>已开启</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label>已关闭</Label>
                  </div>
                </div>
              </div>
            </section>

            {/* 徽章 */}
            <section id="badges" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🏷️ 徽章
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">变体</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">项目扩展</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="success" showDot>Success</Badge>
                    <Badge variant="warning" showDot>Warning</Badge>
                    <Badge variant="destructive" showDot>Danger</Badge>
                    <Badge variant="info" showDot>Info</Badge>
                    <Badge showDot>Primary</Badge>
                  </div>
                </div>
              </div>
            </section>

            {/* 头像 */}
            <section id="avatars" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  👤 头像
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">尺寸</h3>
                  <div className="flex items-end gap-4">
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="text-xs">XS</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback className="text-xs">SM</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-11 h-11">
                      <AvatarFallback className="text-sm">MD</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-14 h-14">
                      <AvatarFallback className="text-lg">LG</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-18 h-18">
                      <AvatarFallback className="text-2xl">XL</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-text-600 mb-4">头像组</h3>
                  <div className="flex -space-x-2">
                    <Avatar className="border-2 border-white">
                      <AvatarFallback className="bg-primary-50 text-primary-700">张</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white">
                      <AvatarFallback className="bg-blue-50 text-blue-700">李</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white">
                      <AvatarFallback className="bg-amber-50 text-amber-700">王</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white">
                      <AvatarFallback className="bg-bg-100 text-text-500">+5</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>
            </section>

            {/* 进度条 */}
            <section id="progress" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📊 进度条
                </h2>
              </div>
              <div className="p-6 space-y-6 max-w-md">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-500">默认进度</span>
                    <span className="font-medium">33%</span>
                  </div>
                  <Progress value={33} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-500">成功</span>
                    <span className="font-medium">66%</span>
                  </div>
                  <Progress value={66} variant="success" size="sm" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-500">警告</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <Progress value={45} variant="warning" size="sm" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-500">危险</span>
                    <span className="font-medium">80%</span>
                  </div>
                  <Progress value={80} variant="destructive" size="sm" />
                </div>
              </div>
            </section>

            {/* 骨架屏 */}
            <section id="skeleton" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  💀 骨架屏
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>

                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </section>

            {/* 分隔线 */}
            <section id="separator" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  ➖ 分隔线
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-text-500 mb-2">默认</p>
                    <Separator />
                  </div>
                  <div>
                    <p className="text-xs text-text-500 mb-2">带文本</p>
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <Separator />
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-card px-2 text-xs text-text-500">中间内容</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-text-500 mb-2">垂直</p>
                    <div className="flex items-center gap-4 h-12">
                      <span className="text-sm">左</span>
                      <Separator orientation="vertical" className="h-full" />
                      <span className="text-sm">中</span>
                      <Separator orientation="vertical" className="h-full" />
                      <span className="text-sm">右</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 卡片 */}
            <section id="cards" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  🃏 卡片
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>标准卡片</CardTitle>
                      <CardDescription>这是一个标准卡片的描述</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-text-600">这是卡片的主要内容区域，可以放置各种组件。</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="ghost">取消</Button>
                      <Button>确认</Button>
                    </CardFooter>
                  </Card>

                  <Card hoverable>
                    <CardHeader>
                      <CardTitle>可悬停卡片</CardTitle>
                      <CardDescription>鼠标悬停时有视觉反馈</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-text-600">这个卡片可以被点击，有悬停效果。</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* 弹窗 */}
            <section id="alert-dialog" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📦 弹窗
                </h2>
              </div>
              <div className="p-6">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button>打开弹窗</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>确认操作</AlertDialogTitle>
                      <AlertDialogDescription>
                        此操作不可撤销，请确认是否继续。
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>取消</AlertDialogCancel>
                      <AlertDialogAction>确认</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <div className="mt-8">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">删除确认</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>删除确认</AlertDialogTitle>
                        <AlertDialogDescription>
                          确定要删除这个项目吗？删除后将无法恢复。
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>取消</AlertDialogCancel>
                        <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                          删除
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </section>

            {/* 空状态 */}
            <section id="empty" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📭 空状态
                </h2>
              </div>
              <div className="p-6">
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="text-5xl opacity-60">📭</div>
                  <h4 className="text-lg font-semibold text-text-700">暂无数据</h4>
                  <p className="text-sm text-text-500 max-w-xs mx-auto">
                    当前还没有任何任务，点击下方按钮创建第一个任务
                  </p>
                  <Button className="mt-2">创建任务</Button>
                </div>
              </div>
            </section>

            {/* 表格 */}
            <section id="table" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📋 表格
                </h2>
              </div>
              <div className="p-6">
                <div className="rounded-md border border-border-100 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-bg-50 border-b border-border-100">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold text-text-600 uppercase text-xs tracking-wide">任务名称</th>
                        <th className="text-left py-3 px-4 font-semibold text-text-600 uppercase text-xs tracking-wide">能力单元</th>
                        <th className="text-left py-3 px-4 font-semibold text-text-600 uppercase text-xs tracking-wide">状态</th>
                        <th className="text-left py-3 px-4 font-semibold text-text-600 uppercase text-xs tracking-wide">进度</th>
                        <th className="text-right py-3 px-4 font-semibold text-text-600 uppercase text-xs tracking-wide">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-100">
                      <tr className="hover:bg-bg-50">
                        <td className="py-3 px-4">AGV入库作业部署</td>
                        <td className="py-3 px-4">
                          <Badge className="bg-primary-50 text-primary-700">设备装调</Badge>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>
                            进行中
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium">57%</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="secondary">查看</Button>
                            <Button size="sm" variant="outline">编辑</Button>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-bg-50">
                        <td className="py-3 px-4">传感器数据采集</td>
                        <td className="py-3 px-4">
                          <Badge className="bg-emerald-50 text-emerald-700">数据处理</Badge>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                            已完成
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium">100%</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="secondary">查看</Button>
                            <Button size="sm" variant="outline">编辑</Button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 分页 */}
            <section id="pagination" className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border-100 bg-bg-50">
                <h2 className="text-xl font-semibold text-text-800 flex items-center gap-2">
                  📄 分页
                </h2>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>‹</Button>
                  <Button variant="secondary" size="sm" className="min-w-[2rem]">1</Button>
                  <Button variant="outline" size="sm" className="min-w-[2rem]">2</Button>
                  <Button variant="outline" size="sm" className="min-w-[2rem]">3</Button>
                  <span className="px-2 text-text-500">…</span>
                  <Button variant="outline" size="sm" className="min-w-[2rem]">10</Button>
                  <Button variant="outline" size="sm">›</Button>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
