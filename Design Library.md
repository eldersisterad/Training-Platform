# 🎨 Design Library

> **智慧物流工程师训练平台 · 教师端**
> v4.0 · 2026-07-06 | shadcn 兼容

---

## 目录

### 一、基础部分
- [色彩系统](#1-色彩系统)
- [圆角系统](#2-圆角系统)
- [阴影系统](#3-阴影系统)
- [间距系统](#4-间距系统)
- [排版系统](#5-排版系统)

### 二、组件部分
- [Button 按钮](#button-按钮)
- [Input 输入框](#input-输入框)
- [Select 下拉选择](#select-下拉选择)
- [Checkbox 复选框](#checkbox-复选框)
- [Radio 单选框](#radio-单选框)
- [Switch 开关](#switch-开关)
- [Textarea 文本域](#textarea-文本域)
- [Badge 徽章](#badge-徽章)
- [Avatar 头像](#avatar-头像)
- [Progress 进度条](#progress-进度条)
- [Skeleton 骨架屏](#skeleton-骨架屏)
- [Separator 分隔线](#separator-分隔线)
- [Alert Dialog 弹窗](#alert-dialog-弹窗)

### 三、组合组件部分
- [Card 卡片](#card-卡片)
- [Data Table 数据表格](#data-table-数据表格)
- [Empty State 空状态](#empty-state-空状态)
- [Pagination 分页](#pagination-分页)

---

## 一、基础部分

### 1. 色彩系统

基于 shadcn 变量规范。

#### 核心语义色 (shadcn 标准)

| CSS 变量 | 默认色值 | 说明 |
|----------|----------|------|
| `--background` | `#ffffff` | 页面背景 |
| `--foreground` | `#252525` | 前景文字 |
| `--card` | `#ffffff` | 卡片背景 |
| `--card-foreground` | `#252525` | 卡片文字 |
| `--popover` | `#ffffff` | 弹出层背景 |
| `--popover-foreground` | `#252525` | 弹出层文字 |
| `--primary` | `#087f78` | 主色 |
| `--primary-foreground` | `#ffffff` | 主色文字 |
| `--secondary` | `#f7f7f7` | 次色 |
| `--secondary-foreground` | `#252525` | 次色文字 |
| `--muted` | `#f7f7f7` | 弱化背景 |
| `--muted-foreground` | `#8e8e8e` | 弱化文字 |
| `--accent` | `#f7f7f7` | 强调背景 |
| `--accent-foreground` | `#252525` | 强调文字 |
| `--destructive` | `#f43f5e` | 危险色 |
| `--border` | `#ebebeb` | 边框 |
| `--input` | `#ebebeb` | 输入框边框 |
| `--ring` | `#b4b4b4` | 焦点环 |

#### 图表色 (shadcn 标准)

| CSS 变量 | 色值 |
|----------|------|
| `--chart-1` | `#dedede` |
| `--chart-2` | `#8e8e8e` |
| `--chart-3` | `#707070` |
| `--chart-4` | `#5f5f5f` |
| `--chart-5` | `#454545` |

#### 项目扩展色

| CSS 变量 | 色值 | 用途 |
|----------|------|------|
| `--success` | `#10b981` | 成功 · 已完成 |
| `--warning` | `#f59e0b` | 警告 · 待处理 |
| `--info` | `#3b82f6` | 信息 · 进行中 |

#### 主色色阶

| CSS 变量 | 色值 |
|----------|------|
| `--primary-50` | `#e6f5f4` |
| `--primary-100` | `#ccebe8` |
| `--primary-200` | `#99d6d1` |
| `--primary-300` | `#66c2ba` |
| `--primary-400` | `#33ada3` |
| `--primary-500` | `#087f78` |
| `--primary-600` | `#06726b` |
| `--primary-700` | `#05645e` |
| `--primary-800` | `#045651` |
| `--primary-900` | `#034943` |

#### 辅助色色阶

| CSS 变量 | 色值 |
|----------|------|
| `--blue-50` | `#eef6ff` |
| `--blue-100` | `#dbeafe` |
| `--blue-500` | `#3b82f6` |
| `--blue-600` | `#2563eb` |
| `--blue-700` | `#1d4ed8` |
| `--amber-50` | `#fffbeb` |
| `--amber-100` | `#fef3c7` |
| `--amber-500` | `#f59e0b` |
| `--amber-600` | `#d97706` |
| `--amber-700` | `#b45309` |
| `--emerald-50` | `#ecfdf5` |
| `--emerald-100` | `#d1fae5` |
| `--emerald-500` | `#10b981` |
| `--emerald-600` | `#059669` |
| `--rose-50` | `#fff1f2` |
| `--rose-100` | `#ffe4e6` |
| `--rose-500` | `#f43f5e` |
| `--rose-600` | `#e11d48` |

#### 中性色系统

| CSS 变量 | 色值 |
|----------|------|
| `--text-900` | `#0b1a1e` |
| `--text-800` | `#122a2f` |
| `--text-700` | `#1a3a40` |
| `--text-600` | `#2d4f55` |
| `--text-500` | `#4d6a70` |
| `--text-400` | `#7a8f94` |
| `--text-300` | `#a8b7ba` |
| `--text-200` | `#c9d5d8` |
| `--text-100` | `#e5ecee` |
| `--bg-50` | `#f8fafb` |
| `--bg-100` | `#f0f4f5` |
| `--bg-200` | `#e3e9ec` |
| `--border-50` | `#f0f4f5` |
| `--border-100` | `#e5ecee` |
| `--border-200` | `#c9d5d8` |
| `--border-300` | `#a8b7ba` |

---

### 2. 圆角系统

| CSS 变量 | 值 | shadcn 对应 | 用途 |
|----------|----|-------------|------|
| `--radius` | `0.5rem` (8px) | `radius` | 默认圆角 |

---

### 3. 阴影系统

| CSS 变量 | 值 | 用途 |
|----------|-----|------|
| `--shadow-xs` | `0 1px 2px rgba(8, 127, 120, 0.04)` | 极轻阴影 |
| `--shadow-sm` | `0 1px 3px rgba(8, 127, 120, 0.06)` | 轻阴影 |
| `--shadow` | `0 4px 12px rgba(8, 127, 120, 0.08)` | 默认阴影 |
| `--shadow-md` | `0 6px 20px rgba(8, 127, 120, 0.10)` | 中等阴影 |
| `--shadow-lg` | `0 8px 32px rgba(8, 127, 120, 0.12)` | 大阴影 |
| `--shadow-xl` | `0 12px 48px rgba(8, 127, 120, 0.16)` | 超大阴影 |
| `--shadow-primary` | `0 4px 16px rgba(8, 127, 120, 0.30)` | 主色阴影 |

---

### 4. 间距系统

基于 Tailwind 4px 基准：

| Tailwind 类 | 值 |
|-------------|----|
| `space-1` / `gap-1` | `0.25rem` (4px) |
| `space-2` / `gap-2` | `0.5rem` (8px) |
| `space-3` / `gap-3` | `0.75rem` (12px) |
| `space-4` / `gap-4` | `1rem` (16px) |
| `space-5` / `gap-5` | `1.25rem` (20px) |
| `space-6` / `gap-6` | `1.5rem` (24px) |
| `space-8` / `gap-8` | `2rem` (32px) |
| `space-10` / `gap-10` | `2.5rem` (40px) |
| `space-12` / `gap-12` | `3rem` (48px) |

---

### 5. 排版系统

#### 字号

| Tailwind 类 | 像素值 | 用途 |
|-------------|--------|------|
| `text-xs` | `0.625rem` (10px) | 标签/元信息 |
| `text-sm` | `0.75rem` (12px) | 辅助文字 |
| `text-base` | `0.875rem` (14px) | 正文默认 |
| `text-lg` | `1.25rem` (20px) | 卡片标题 |
| `text-xl` | `1.5rem` (24px) | 区块标题 |
| `text-2xl` | `1.75rem` (28px) | 页面标题 |
| `text-3xl` | `2rem` (32px) | 大标题 |

---

## 二、组件部分

### Button 按钮

#### 变体 (Variants)

| Variant | 类名 | 说明 |
|---------|------|------|
| Default | `variant="default"` | 主色背景，hover 主色加深 + 主色阴影 |
| Secondary | `variant="secondary"` | 主色浅背景，主色文字 |
| Destructive | `variant="destructive"` | 危险色背景 |
| Outline | `variant="outline"` | 描边，hover 变主色边框和背景 |
| Ghost | `variant="ghost"` | 透明背景 |
| Link | `variant="link"` | 链接样式 |

#### 尺寸 (Sizes)

| Size | 类名 | 说明 |
|------|------|------|
| Default | `size="default"` | 默认尺寸 h-10 |
| Sm | `size="sm"` | 小尺寸 h-9 |
| Lg | `size="lg"` | 大尺寸 h-11 |
| Icon | `size="icon"` | 图标按钮 |

#### 状态

- 加载中: `loading` 属性 → 显示旋转图标
- 禁用: `disabled` 属性 → 半透明 + 不可点击
- 点击: `active:scale-[0.97]`

#### 使用示例

```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="default">
  按钮
</Button>

<Button variant="outline" size="sm" disabled>
  禁用按钮
</Button>

<Button loading>
  加载中
</Button>
```

---

### Input 输入框

#### 类型

| 属性 | 值 |
|------|-----|
| `type` | `text` / `email` / `password` / `number` 等 |

#### 变体

| Variant | 类名 | 说明 |
|---------|------|------|
| Default | `variant="default"` | 正常样式 |
| Error | `variant="error"` | 错误状态 |

#### 尺寸

| Size | 类名 | 说明 |
|------|------|------|
| Default | `size="default"` | 默认尺寸 |
| Sm | `size="sm"` | 小尺寸 |
| Lg | `size="lg"` | 大尺寸 |

#### 状态

- 默认: 正常样式，placeholder 文字色 text-400
- Focus: `focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(8,127,120,0.12)]`
- Hover: `hover:border-border-300`
- Disabled: `cursor-not-allowed opacity-50 disabled:bg-bg`
- Error: `border-destructive shadow-[0_0_0_3px_rgba(244,63,94,0.1)]`

#### 使用示例

```tsx
import { Input } from "@/components/ui/input"

<Input placeholder="请输入..." />
<Input type="email" placeholder="邮箱" disabled />
<Input variant="error" placeholder="错误状态" />
```

---

### Select 下拉选择

#### 组件结构

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
```

#### 交互规范

- Trigger 视觉与 `Input` 对齐，默认高度 `h-10`
- 默认状态显示正文色，未选择时使用 `text-text-400`
- Focus 状态沿用统一主色描边与阴影
- 下拉面板使用 `Card` 系视觉：圆角、描边、阴影
- 选中项显示勾选图标，悬停/聚焦态使用 `primary-50`

#### 使用示例

```tsx
<Select defaultValue="class-2301">
  <SelectTrigger className="w-[220px]">
    <SelectValue placeholder="请选择班级" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="all">全学院统计</SelectItem>
    <SelectItem value="class-2301">物流工程2301班</SelectItem>
    <SelectItem value="class-2302">物流工程2302班</SelectItem>
  </SelectContent>
</Select>
```

---

### Checkbox 复选框

#### 属性

| 属性 | 说明 |
|------|------|
| `checked` | 选中状态 |
| `disabled` | 禁用状态 |

#### 使用示例

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <label htmlFor="terms">接受条款</label>
</div>
```

---

### Radio 单选框

#### 使用示例

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

<RadioGroup defaultValue="option-one">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">选项一</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-two" id="option-two" />
    <Label htmlFor="option-two">选项二</Label>
  </div>
</RadioGroup>
```

---

### Switch 开关

#### 属性

| 属性 | 说明 |
|------|------|
| `checked` | 开启状态 |
| `disabled` | 禁用状态 |

#### 使用示例

```tsx
import { Switch } from "@/components/ui/switch"

<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">飞行模式</Label>
</div>
```

---

### Textarea 文本域

#### 变体

| Variant | 类名 | 说明 |
|---------|------|------|
| Default | `variant="default"` | 正常样式 |
| Error | `variant="error"` | 错误状态 |

#### 使用示例

```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="请输入描述..." />
<Textarea variant="error" placeholder="错误状态" />
```

---

### Badge 徽章

#### 变体

| Variant | 类名 | 背景 | 文字 |
|---------|------|------|------|
| Default | `variant="default"` | primary-50 | primary-700 |
| Secondary | `variant="secondary"` | secondary | secondary-foreground |
| Destructive | `variant="destructive"` | rose-50 | rose-600 |
| Success | `variant="success"` | emerald-50 | emerald-600 |
| Warning | `variant="warning"` | amber-50 | amber-600 |
| Info | `variant="info"` | blue-50 | blue-600 |
| Outline | `variant="outline"` | 透明 + border | foreground |

#### 尺寸

| Size | 类名 | 说明 |
|------|------|------|
| Default | `size="default"` | 默认尺寸 |
| Sm | `size="sm"` | 小尺寸 |
| Lg | `size="lg"` | 大尺寸 |

#### 属性

| 属性 | 说明 |
|------|------|
| `showDot` | 是否显示颜色点 |

#### 使用示例

```tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="default">默认</Badge>
<Badge variant="success" showDot>成功</Badge>
<Badge variant="outline">描边</Badge>
```

---

### Avatar 头像

#### 使用示例

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

---

### Progress 进度条

#### 变体

| Variant | 类名 | 说明 |
|---------|------|------|
| Default | `variant="default"` | 主色 |
| Success | `variant="success"` | 成功色 |
| Warning | `variant="warning"` | 警告色 |
| Destructive | `variant="destructive"` | 危险色 |

#### 尺寸

| Size | 类名 | 说明 |
|------|------|------|
| Default | `size="default"` | 默认高度 |
| Sm | `size="sm"` | 小高度 |

#### 使用示例

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={33} />
<Progress value={66} variant="success" size="sm" />
```

---

### Skeleton 骨架屏

#### 使用示例

```tsx
import { Skeleton } from "@/components/ui/skeleton"

<div className="flex items-center space-x-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>
```

---

### Separator 分隔线

#### 使用示例

```tsx
import { Separator } from "@/components/ui/separator"

<Separator />
<Separator orientation="vertical" />
```

---

### Alert Dialog 弹窗

#### 组件结构

```tsx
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
} from "@/components/ui/alert-dialog"
```

#### 使用示例

```tsx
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
```

---

## 三、组合组件部分

### Card 卡片

#### 结构

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>
    内容
  </CardContent>
  <CardFooter>
    底部
  </CardFooter>
</Card>
```

#### 扩展属性

| 属性 | 说明 |
|------|------|
| `hoverable` | 可悬停: Hover 上浮 1px + 阴影加深 + 边框变 primary-200 |
| `selected` | 已选中: 主色边框 + 主色阴影 |

---

### Data Table 数据表格

#### 基础结构

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

<Table>
  <TableCaption>列表</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>表头</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>单元格</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

### Empty State 空状态

#### 组件规范

| 元素 | 样式 |
|------|------|
| 图标 | `h-12 w-12 text-muted-foreground` |
| 标题 | `text-lg font-semibold` |
| 描述 | `text-sm text-muted-foreground max-w-sm mx-auto` |
| 操作区 | `mt-4` |

#### 使用示例

```tsx
<div className="flex flex-col items-center justify-center py-12 text-center">
  <div className="h-12 w-12 text-muted-foreground">📭</div>
  <h3 className="mt-4 text-lg font-semibold">暂无数据</h3>
  <p className="mt-2 text-sm text-muted-foreground">
    当前还没有任何任务，点击下方按钮创建第一个任务
  </p>
  <Button className="mt-4">创建任务</Button>
</div>
```

---

### Pagination 分页

#### 使用示例

```tsx
import { Button } from "@/components/ui/button"

<div className="flex items-center gap-2">
  <Button variant="outline" size="sm" disabled>‹</Button>
  <Button variant="secondary" size="sm" className="min-w-[2rem]">1</Button>
  <Button variant="outline" size="sm" className="min-w-[2rem]">2</Button>
  <Button variant="outline" size="sm">›</Button>
</div>
```

---

## 布局规范

### 容器宽度

- 最大宽度: `max-w-7xl` (1280px)
- 居中布局: `mx-auto`

### 间距模式

| 场景 | 间距 |
|------|------|
| 页面边距 | `px-6` (24px) |
| 区块间距 | `py-8` (32px) |
| 组件间距 | `space-y-4` / `gap-4` |

### 全局样式

```css
* {
  outline: none !important;
}
*:focus,
*:focus-visible {
  outline: none !important;
}
```

---

> **智慧物流工程师训练平台 · Design Library v4.0 · shadcn 兼容**
