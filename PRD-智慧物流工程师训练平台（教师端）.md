# 智慧物流工程师训练平台（教师端）— 开发需求规格说明书

> **版本**: v1.0  
> **日期**: 2026-07-03  
> **适用对象**: UI 设计师、前端开发工程师、后端开发工程师  
> **文档定位**: 本项目为单页应用(SPA)，所有视图在同一 HTML 文件中通过 CSS display 控制切换。本文档遵循 **"先读取完整代码，再输出逐条规则"** 的原则，每个需求都对应了具体的 HTML 结构、JS 交互逻辑和 CSS 表现规则。

---

## 目录

1. [项目架构与导航系统](#1-项目架构与导航系统)
2. [全局 UI 组件规范](#2-全局-ui-组件规范)
3. [训练中心（仪表盘）](#3-训练中心仪表盘)
4. [工程地图](#4-工程地图)
5. [工程任务库](#5-工程任务库)
6. [任务工作台](#6-任务工作台)
7. [训练管理](#7-训练管理)
8. [企业中心](#8-企业中心)
9. [能力画像](#9-能力画像)
10. [响应式规则](#10-响应式规则)
11. [Mock 数据规范](#11-mock-数据规范)
12. [后端 API 接口定义（待实现）](#12-后端-api-接口定义待实现)

---

## 1. 项目架构与导航系统

### 1.1 整体架构

```
┌────────────────────────────────────────────────┐
│  app-shell (CSS Grid: 248px 1fr)               │
├──────────┬─────────────────────────────────────┤
│ sidebar  │ main                                 │
│ (fixed)  │ ├── topbar (面包屑 + 用户信息)        │
│          │ ├── section.view#dashboard-view      │
│          │ ├── section.view#map-view            │
│          │ ├── section.view#tasks-view          │
│          │ ├── section.view.workbench-view      │
│          │ ├── section.view#teacher-view        │
│          │ ├── section.view#enterprise-view     │
│          │ └── section.view#profile-view        │
│          └── div.toast                          │
└──────────┴─────────────────────────────────────┘
```

- **SPA 切换机制**: `showView(viewName)` 函数通过 `document.querySelectorAll(".view")` 遍历所有视图，移除 `active` 类，再给目标视图添加 `active`。同时更新面包屑文本 `#page-breadcrumb` 和导航高亮 `.nav-item.active`。
- **CSS 控制**: `.view { display:none; }` + `.view.active { display:flex/flex-direction:column }`。`workbench-view` 例外，需单独写 `.workbench-view.active { display:flex }`。

### 1.2 侧边栏导航

| data-view | 菜单名称 | 图标 | 徽标(em) |
|-----------|----------|------|----------|
| dashboard | 训练中心 | ⌂ | 无 |
| map | 工程地图 | ◇ | 无 |
| tasks | 工程任务库 | ▦ | 24 |
| workbench | 任务工作台 | ▶ | status-dot(红点) |
| teacher | 训练管理 | ◎ | 6 |
| enterprise | 企业中心 | 🏢 | 5 |
| profile | 能力画像 | ◒ | 无 |

**交互规则**:
- `data-view` 属性值直接对应视图 ID（`#${viewName}-view`）
- 点击后触发 `showView(viewName)`
- 侧边栏底部显示当前训练中心名称（固定区域，非交互）

### 1.3 顶栏（Topbar）

- **面包屑**: `教师训练端 / <span id="page-breadcrumb">训练中心</span>`。通过 `showView()` 中的 `pageNames[viewName]` 字典映射更新。
- **右侧操作区**: 搜索按钮 / 通知按钮（带红点） / 用户头像和名称（周启明·物流工程专业教师）
- **`data-jump` 属性**: 视图外的 jump 按钮统一使用 `data-jump="viewName"` 触发 `showView()`，例如`<button data-jump="tasks">继续训练 →</button>`

### 1.4 视图切换对照表

| 导航项 | 视图 ID | view 类名 | breadcrumb 显示 |
|--------|---------|-----------|----------------|
| 训练中心 | `#dashboard-view` | `.view.active`(默认) | 训练中心 |
| 工程地图 | `#map-view` | `.view` | 工程地图 |
| 工程任务库 | `#tasks-view` | `.view` | 工程任务库 |
| 任务工作台 | `#workbench-view` | `.view.workbench-view` | 任务工作台 |
| 训练管理 | `#teacher-view` | `.view` | 训练管理 |
| 企业中心 | `#enterprise-view` | `.view` | 企业中心 |
| 能力画像 | `#profile-view` | `.view` | 能力画像 |

---

## 2. 全局 UI 组件规范

### 2.1 设计令牌（CSS 变量）

```css
/* 主色 */
--primary: #22d3c5;            /* 主色调（青绿）按钮/高亮/active 状态 */
--primary-dark: #087f78;       /* 深色主色，hover / 强调文本 */
--primary-light: #e6faf8;      /* 浅色背景 */
--primary-border: #b2f0ea;     /* 边框 */

/* 辅助色 */
--accent-blue: #0d9488;
--accent-amber: #ff9f43;       
--accent-purple: #8978ff;
--accent-lime: #b9f34a;

/* 表面与背景 */
--surface: #ffffff;
--surface-subtle: #f3f6f8;
--bg: #f3f6f8;

/* 边框 */
--border: #dfe7e9;
--border-light: #e9edef;

/* 文字 */
--text: #102228;
--text-muted: #6d7d83;
--text-dim: #8fa2a7;

/* 阴影 */
--shadow-sm: 0 1px 3px rgba(0,0,0,.04);
--shadow: 0 4px 12px rgba(20,50,57,.06);
--shadow-lg: 0 8px 24px rgba(20,50,57,.08);
--shadow-xl: 0 12px 32px rgba(20,50,57,.1);

/* 功能色 */
--success: #087f78;
--warning: #ff9f43;
--danger: #ef4444;
```

### 2.2 全局组件

| 组件 | CSS 类 | 说明 |
|------|--------|------|
| Panel 卡片 | `.panel` | 白色背景，8px 圆角，`var(--shadow)` 阴影，内边距 20px |
| Panel 头部 | `.panel-head` | flex 行，含 `.eyebrow`(小字标签) + `h2`(标题) |
| 主要按钮 | `.primary-button` | `background: var(--primary)`，文字 `#092226`，圆角 8px，hover 变深色 |
| 描边按钮 | `.outline-button` | 透明背景 + `1px solid var(--border)` |
| inline 操作 | `.primary-inline-action` | 绿色背景小按钮，用于卡片内操作 |
| 标签 | `.tag` | 小圆角标签，组合 `.violet-tag` / `.lime-tag` / `.blue-tag` 等 |
| 进度条 | `.progress` | 6px 高，`#dfe7e9` 背景，子元素 `i` 定义宽度和 `var(--primary)` 颜色 |
| 面包屑小字 | `.eyebrow` | `10px` 字号，`#8fa2a7` 大写字母间距 |
| Toast | `#toast` | 固定底部的提示条，通过 JS 控制显示 |

### 2.3 类选择器（.filter-select / .search-input）

| 类名 | 用途 | 样式规范 |
|------|------|----------|
| `.filter-select` | 下拉筛选器 | 白色背景，1px border，12px 字号，8px 圆角 |
| `.search-input` | 搜索输入框 | 同上，但可输入文本 |
| `.class-select` | 班级选择器 | 出现在多个页面顶部标题栏右侧 |

---

## 3. 训练中心（仪表盘）

### 3.1 布局结构

```
hero-bar (班级选择 + 状态 + 操作按钮)
  └── AI 学情洞察卡片 (可关闭)
metrics-grid (4 个 metric-card)
dashboard-grid (2 列：capability-panel + career-dashboard-panel)
lower-grid (2 列：activity-panel + active-task-card)
AI 诊断弹窗 (overlay)
```

### 3.2 班级选择器

```
ID: #dash-class-select
选项: 全学院统计（默认）/ 物流工程2301班 / 2302班 / 2303班 / 智慧物流2301班
```

**数据来源**: 下拉列表选项值即班级名，切换后全局所有数据需要刷新。

**跳转按钮**: 
- "查看训练情况" → `data-jump="teacher"` 跳转训练管理
- "查看能力报告" → `data-jump="profile"` 跳转能力画像

### 3.3 AI 学情洞察卡片

| 属性 | 值 |
|------|-----|
| ID | `.ai-insight-card` |
| 关闭按钮 | `.ai-insight-close` → JS 绑定 `display:none` |
| 文本内容动态区 | `#ai-insight-text` |
| 数据源 | 后端 AI 分析接口，每周自动生成一条洞察 |

**文本模板**:
```
本周 <strong>{班级名}</strong> 整体表现良好，
<strong>{学生名}</strong> 等 <strong>{N}</strong> 名同学进步显著（<strong>+{P}%</strong>）。
但 <strong>"{薄弱模块}"</strong> 模块全班通过率低于预期，
建议关注。已有 <strong>{N}</strong> 名学生触发
<strong>"学习停滞"</strong> 预警，请及时介入。
```

### 3.4 四个统计卡片（metrics-grid）

#### 卡片 1: 本学期训练任务
| 字段 | 值 |
|------|-----|
| 图标 | `.metric-icon.blue` → 内容 `◫` |
| 标题 | `#metric1-label` = "本学期训练任务" |
| 变化率 | `#metric1-change` = "较上周 <em>+4</em>" |
| 数值 | `#metric1-value` = 24 |
| 单位 | `#metric1-unit` = "项" |
| 趋势图 | SVG sparkline 折线图（绿色渐变区域） |
| 操作按钮 | "继续训练 →" → `data-jump="tasks"` |

**数据规则**: 24 项 = 全部能力单元下所有任务的总数。`+4` = 本周较上周新增数量，正数绿色 `em`，负数红色。

#### 卡片 2: 岗位达成率
| 字段 | 值 |
|------|-----|
| 图标 | `.metric-icon.green` → `✓` |
| 标题 | "岗位达成率" |
| 数值 | `#metric2-value` = 78 |
| 进度条 | `#metric2-bar` 宽度 78% |
| 详情 | `#metric2-detail` = "已完成 186 人次" |
| 目标 | "目标 85%" |

**数据规则**: 78% = (已达标人次 / 总人次) × 100，已完成 186 人次 = 各任务完成人次的累加。

#### 卡片 3: 训练时长
| 字段 | 值 |
|------|-----|
| 图标 | `.metric-icon.purple` → `⌁` |
| 标题 | "训练时长" |
| 周期 | `#metric3-period` = "本月" |
| 数值 | `#metric3-value` = 326 |
| 单位 | "小时" |
| 在线状态 | `#metric3-status` = "<i></i>28人正在学习" |

**数据规则**: 326 小时 = 本月所有学生训练时长总和。28 人在线 = 当前正在系统中的学生数。

#### 卡片 4: 待批阅成果
| 字段 | 值 |
|------|-----|
| 图标 | `.metric-icon.orange` → `◈` |
| 标题 | "待批阅成果" |
| 变化率 | `#metric4-change` = "较上周 <em>+2</em>" |
| 数值 | `#metric4-value` = 6 |
| 单位 | "份" |
| 头像堆叠 | `.avatar-stack` 显示 3 个头像缩写 |
| 按钮 | "前往批阅 →" → `data-jump="tasks"`，橙色主题 |

### 3.5 班级工程能力热区（capability-panel）

**ID**: `#dash-cap-list`

**6 个能力行**，每个行结构：

```
.capability-row
  ├── .cap-number = 01~06
  ├── b = 能力名称 (规划设计/场地部署/设备装调/机器人训练/设备维护/运作分析)
  ├── small = 子能力标签
  ├── .cap-track > i (宽度百分比)
  └── strong = 百分比数字
```

**子能力标签对应关系**:

| 能力单元 | 子能力列表 |
|----------|-----------|
| 规划设计 | 仓储规划 · 流程设计 · 仿真验证 |
| 场地部署 | 现场勘测 · 标识部署 · 点位规划 |
| 设备装调 | 设备配置 · 点位标定 · 联机调试 |
| 机器人训练 | 任务编排 · 协同控制 · 场景训练 |
| 设备维护 | 状态巡检 · 故障诊断 · 维护保养 |
| 运作分析 | 数据采集 · 效能分析 · 优化决策 |

**最低能力标记**: `.is-lowest` 类标记最低能力行（设备维护 45%），额外显示 AI 诊断按钮 `.ai-diagnose-btn`（✨ 图标）。

**按钮**: "查看完整工程地图 →" → `data-jump="map"`

### 3.6 班级人岗匹配度（career-dashboard-panel）

**ID**: `.career-dashboard-panel`

#### 3.6.1 环形图（CDP Ring）
- SVG 圆环：总周长 251，`stroke-dashoffset="45"` 表示 82%
- 中心显示 `82%` + "整体匹配度"
- 82% = 所有学生的平均人岗匹配度

#### 3.6.2 岗位匹配列表（3 个岗位）

| 岗位 | 匹配度 | 颜色 |
|------|--------|------|
| 智慧物流设备工程师 | 82% | `--accent-blue: #0d9488` |
| 物流机器人装调工程师 | 68% | `--accent-amber: #ff9f43` |
| 智慧仓规划助理工程师 | 74% | `--accent-blue: #0d9488` |

**高亮规则**: 最高匹配度岗位自动添加 `.active` 类。

#### 3.6.3 底部信息（CDP Footer）

| 字段 | 数据 |
|------|------|
| 最适配岗位 | 智慧物流设备工程师（取最高匹配度） |
| 能力缺口 | 3 项（低于 60% 的能力单元数） |
| 覆盖学生 | 26 人（匹配度 > 60% 的学生数） |

#### 3.6.4 推荐招聘信息

4 条招聘卡片，每条结构：

```
.cdp-recruit-item
  ├── 🏢 图标
  ├── b = 岗位名称
  ├── .cdp-recruit-company = 公司 · 地点
  └── .cdp-recruit-match = 匹配 N%
```

**匹配度计算**: 该岗位要求技能与该生能力画像的余弦相似度（后端逻辑）。

### 3.7 最近教学动态

**ID**: `#dash-activity-list`

3 条动态记录，每条结构：

```
.activity
  ├── .activity-icon (upload/score/team 三种样式)
  ├── b = 事件主题
  ├── small = 关联任务
  └── time = 时间描述
```

**事件类型图标映射**:

| 类名 | 图标文本 | 用途 |
|------|---------|------|
| `.upload` | ↑ | 学生提交报告 |
| `.score` | AI | AI 批阅结果 |
| `.team` | 组 | 小组状态变化 |

**时间显示规则**: 
- < 1 小时 → "N 分钟前"
- 1~24 小时 → "N 小时前"
- 1 天 ~ 7 天 → "N 天前"
- > 7 天 → 具体日期

### 3.8 当前进行任务

**ID**: `#dash-task-panel`

| 字段 | 数据 | ID |
|------|------|-----|
| 标题 | "智能物流设备实施工程师" | `#dash-task-cover-label` |
| 任务名称 | "AGV 入库作业场景部署与调试" | `#dash-task-name` |
| 学时 | "4 学时" | `#dash-task-hours` |
| 参与人数 | "32 人参与" | `#dash-task-count` |
| 进度条 | 57% | `#dashboard-progress` |

**封面视觉**: `.task-cover-grid` + `.agv-mini` 纯 CSS 绘制的 AGV 场景装饰（非图片）。

**按钮**: "进入任务工作台 →" → `data-jump="workbench"`

### 3.9 AI 诊断弹窗

**ID**: `#aiDiagnoseOverlay`

**触发条件**: 点击能力热区中"设备维护"行的 ✨ 按钮。

**弹窗结构**:

```
.ai-diagnose-popup
  ├── ✕ 关闭按钮 (#aiDiagnoseClose)
  ├── 头部: ✨ 图标 + "AI 诊断分析" + "设备维护 · 能力达成率 45%"
  ├── 📊 AI 分析: 该班级在"故障诊断"环节平均耗时超出标准值 30%，主要卡点在"传感器异常排查"
  ├── 💡 AI 建议: 建议为未达标学生推送《传感器基础排查》专项微课，并增加 2 次虚拟仿真练习
  └── "一键布置 AI 推荐任务 →" 按钮 (#aiAssignTask)
```

**JS 规则**:
- 点击 ✕ 或遮罩层关闭
- 点击"一键布置" → Toast"已成功布置推荐任务"

---

## 4. 工程地图

### 4.1 布局

```
page-title (标题 + 班级选择器 + 导出按钮)
career-path (3 个目标岗位按钮)
map-canvas (6 列 map-flow)
map-insight (AI 教学建议)
```

### 4.2 目标岗位选择

3 个岗位按钮，带 `.active` 类表示当前选中：

| 序号 | 岗位 | 班级平均匹配度 |
|------|------|---------------|
| 01 | 智能物流设备实施工程师 | 78% |
| 02 | 物流机器人装调工程师 | 72% |
| 03 | 智慧仓规划助理工程师 | 68% |

**点击切换**: 移除所有 `.career` 的 `.active` 类，给点击的按钮添加 `.active`，同时刷新右侧地图数据。

### 4.3 能力地图流（map-flow）

6 列，每列对应一个能力单元：

| 列 | 能力单元 | 达成度 | CSS 颜色类 |
|----|----------|--------|-----------|
| 1 | 规划设计 | 68% | `.cyan-unit` |
| 2 | 场地部署 | 84% | `.violet-unit` (班级优势) + `.featured` |
| 3 | 设备装调 | 76% | `.lime-unit` |
| 4 | 机器人训练 | 52% | `.blue-unit` |
| 5 | 设备维护 | 45% | `.rose-unit` |
| 6 | 运作分析 | 61% | `.orange-unit` |

**技能节点状态**:

| CSS 类 | 状态 | 显示 |
|--------|------|------|
| `.skill-node.complete` | 已完成 | ✓ 图标 + 平均得分 |
| `.skill-node.active` | 进行中 | ◉ 图标 + "N 个小组跟进中" |
| `.skill-node.active.glow` | 重点跟进 | 同上 + 发光动画 |
| `.skill-node.locked` | 待解锁 | · 图标 + "待下轮训练解锁" |

**节点数据示例**:
```
规划设计列:
  ├── ✓ 业务需求分析 (平均得分 88)
  ├── ✓ 设备配置 (平均得分 84)
  ├── ◉ 布局规划 (4 个小组跟进中) [active]
  └── · 仿真分析 (待下轮训练解锁) [locked]
```

### 4.4 教学建议（map-insight）

```
AI 图标 + "教学建议"
b: 班级在"场地部署"表现突出，下一步建议聚焦"点位标定"和"异常原因分析"。
p: 建议在完成当前 AGV 任务后，追加 1 次异常诊断微训练，并增加复测流程模板。
按钮: "查看推荐任务 →" → data-jump="tasks"
```

**数据规则**: 建议文本根据当前能力达成度的最低模块动态生成。

---

## 5. 工程任务库

### 5.1 布局

```
page-title (标题 + 班级选择器 + "创建任务包" 按钮)
last-task-banner (上次进行任务)
filter-bar (搜索 + 能力单元 filter-chips + 筛选按钮)
task-grid (N 个 horizontal-task-card)
```

### 5.2 "上次进行"横幅

**显示条件**: 当用户有未完成的进行中任务时显示。

**数据**:
- 标题: "上次进行"
- 任务名: `#last-task-name` = "智慧仓业务需求分析"
- 元信息: "规划设计 · 业务需求分析 · 上次进行时间 2026.06.23"
- 如果无进行中任务，此横幅隐藏。

### 5.3 筛选栏

#### 搜索框
- `#task-search` placeholder: "搜索任务、设备或能力点"
- 实时过滤: 输入文字后与任务卡片 `data-title` 和 `data-category` 属性匹配

#### 能力单元过滤芯片（filter-chip）

7 个芯片按钮:

| 标签 | 数据属性 | 任务数量 |
|------|---------|----------|
| 全部任务 | `data-filter="全部"` | 42 |
| 规划设计 | `data-filter="规划设计"` | 4 |
| 场地部署 | `data-filter="场地部署"` | 7 |
| 设备装调 | `data-filter="设备装调"` | 13 |
| 机器人训练 | `data-filter="机器人训练"` | 5 |
| 设备维护 | `data-filter="设备维护"` | 9 |
| 运作分析 | `data-filter="运作分析"` | 4 |

**筛选规则**: 点击某个 chip → 移除所有 chip 的 `.active` → 给点击的添加 `.active` → 遍历 task-card，匹配 `data-category` 属性是否包含筛选值，"全部任务"显示所有。

### 5.4 任务卡片（horizontal-task-card）

**HTML 属性**:
- `data-category`: "能力单元 子能力"（如 "规划设计 业务需求分析"）
- `data-title`: 任务名称

**卡片结构**:

```
.horizontal-task-card
  ├── .task-image (纯 CSS 场景图，左 38%)
  │   ├── .scene-agv > i (AGV 小车)
  │   ├── .scene-rack.one (左侧货架)
  │   └── .scene-rack.two (右侧货架)
  └── .task-card-body (右 62%)
      ├── .tag-row: 能力单元标签 + 子能力标签
      ├── h3: 任务名称
      ├── p: 任务描述
      ├── .task-card-meta: "N 学时" + "N 人参与"
      └── .task-card-foot
          ├── .task-progress-block: 进度条 + 百分比
          ├── .task-micro-stats: "执行小组 N"
          └── .task-card-actions
              ├── "任务设置" (secondary-action)
              ├── "学员管理" (secondary-action)
              ├── "课后管理" (secondary-action)
              ├── "查看任务" (primary-inline-action) → data-jump="workbench"
              └── 更多操作 ⋮ (task-more-wrapper > task-more-menu)
```

**更多操作菜单**:
- 任务编辑 → `data-action="edit-task"`
- 删除任务 → `data-action="delete-task"` (带 `.danger` 类，红色)

**点击行为**: 更多按钮点击切换 `.task-more-menu` 的显示/隐藏，点击外部关闭。

**所有 42 个任务列表**（6 个能力单元 × 若干子能力 × 若干任务）: 详见 index.html 第 1496~2195 行。每个卡片的数据结构完全一致，仅 `data-category`/`data-title`/h3/p 不同。

---

## 6. 任务工作台

### 6.1 设计思想

**核心原则**: 这是一个"实训步骤导航器"。学生按顺序完成理论学习 → 5 个操作步骤 → 总结，教师端以只读/评分视角呈现。

**为什么用三栏布局**: 左侧为步骤导航（清晰展示当前进度位置），中间为操作区，右侧为 AI 助手（随时答疑）。三栏互不干扰。

### 6.2 布局

```
.wb-header (顶部信息栏 + 进度条)
.wb-body (三栏: .wb-steps + .wb-content + .wb-ai)
```

### 6.3 步骤数据结构

**7 个步骤**，存储在 HTML 中 `data-step` 属性：

| data-step | 步骤名 | 默认状态 | progress 值 |
|-----------|--------|---------|------------|
| theory | 理论学习 | active | 14% |
| step1 | 步骤一：场地检查 | pending | 28% |
| step2 | 步骤二：设备安装 | pending | 42% |
| step3 | 步骤三：系统配置 | pending | 57% |
| step4 | 步骤四：调试运行 | pending | 71% |
| step5 | 步骤五：验收报告 | pending | 85% |
| summary | 任务总结 | pending | 100% |

### 6.4 步骤切换逻辑（switchToStep 函数）

```javascript
function switchToStep(stepId) {
  // 1. 隐藏所有 .wb-content-pane（移除 active）
  // 2. 显示目标 pane（添加 active）
  // 3. 遍历步骤项 .wb-step-item:
  //    - 索引 < 当前 → 添加 .completed 类
  //    - 等于当前 → 添加 .active 类
  // 4. 更新 #step-progress-text = "当前索引+1/7"
  // 5. 更新 #step-progress-bar width = ((idx+1)/7 × 100)%
}
```

**触发方式**:
- 点击左侧 `.wb-step-item`（click 事件，读取 `data-step` 属性）
- 点击"下一步"按钮 `.step-next`（读取 `data-next` 属性）
- 点击"上一步"按钮 `.step-prev`（读取 `data-prev` 属性）

**步骤间数据传递**: 无。每个步骤的内容固定，无需跨步骤保存状态（除文件上传记录外）。

### 6.5 理论学习视图（#pane-theory）

```
.wb-content-header: h2="理论学习" + subtitle
.theory-player: 深色背景播放器占位
  ├── ▶ 播放图标 (56px)
  ├── b = "AGV入库作业操作规范"
  ├── span = "点击开始学习 · 时长 12:30"
  └── "开始学习" 按钮
.theory-resources: 3 个 .theory-resource
  ├── 📄 AGV操作手册V2.1.pdf (2.4 MB) + 下载按钮
  ├── 📊 入库场景部署方案.pptx (5.1 MB) + 下载按钮
  └── 🎬 AGV部署演示视频.mp4 (128 MB) + 下载按钮
.wb-content-actions: "进入步骤一 →"
```

**资源文件类型样式**:
| icon | 文件类型 |
|------|---------|
| 📄 | PDF/Word/Excel 文档 |
| 📊 | PPT 演示文稿 |
| 🎬 | 视频文件 |
| 🖼 | 图片 |

### 6.6 实训步骤视图（#pane-step1 ~ #pane-step5）

每个步骤视图结构一致：

```
.wb-content-header: h2 + subtitle
.step-guide > .step-guide-card
  ├── b: "任务要求"
  └── p: N 条具体要求（带编号）
.upload-area (拖拽上传)
  ├── 📤 + "点击或拖拽文件到此处上传"
  └── "支持照片、视频、PDF、Word、Excel 等格式"
.upload-list (已上传文件列表)
.wb-content-actions: ← 返回上一步 + 提交并进入下一步 →
```

**各步骤的任务要求**:

| 步骤 | 任务要求 |
|------|----------|
| step1 | ① 检查地面平整度 ② 确认导航标线区域无障碍物 ③ 测量并记录场地尺寸 ④ 拍摄场地全景 |
| step2 | ① 按照安装图纸部署充电站 ② 安装导航磁条/二维码标签 ③ 部署工作站终端 ④ 拍摄安装过程 |
| step3 | ① 配置AGV控制台参数 ② 设置导航路径与站点 ③ 配置任务调度规则 ④ 导出配置截图 |
| step4 | ① 启动AGV进行空载运行测试 ② 记录运行轨迹数据 ③ 调试运行参数 ④ 录制运行视频 |
| step5 | ① 汇总所有步骤的成果材料 ② 填写验收报告模板 ③ 提交完整的验收文档包 |

### 6.7 文件上传（核心交互）

**支持的触发方式**:
1. 点击 `.upload-area` 触发隐藏的 `input[type="file"]`
2. 文件拖拽到 `.upload-area` 上释放

**支持的文件类型**:
```
accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
```

**上传列表渲染规则**:

| 文件类型 | icon |
|----------|------|
| `image/*` 开头 | 📷 |
| `video/*` 开头 | 🎬 |
| 其他 | 📄 |

**上传状态**:
- 已完成: `.upload-item` 带 `.upload-item-status.done` → ✓
- 上传中: `.upload-item.uploading` 带进度条 `.upload-item-bar > div` 宽度百分比

**删除规则**: 点击 `.upload-item-del` → 移除整个 `.upload-item`

**拖拽视觉反馈**:
- `dragover`: border-color 变 `--primary`，背景变 `#f6fdfb`
- `dragleave`: 恢复默认边框和背景

### 6.8 任务总结视图（#pane-summary）

```
.summary-card
  └── .score-ring (圆环进度): b=85 + span=/100
  └── .summary-score-text: "总体评分" + 评语
.summary-steps (6 个 .summary-step)
  ├── 理论学习 → "已完成"
  ├── 步骤一 → "92分"
  ├── 步骤二 → "88分"
  ├── 步骤三 → "—" (pending)
  ├── 步骤四 → "—" (pending)
  └── 步骤五 → "—" (pending)
.wb-content-actions: ← 返回步骤五 + "提交任务"
```

**步骤评分状态**:
- `completed` 类 → 显示分数（如 92分）
- `pending` 类 → 显示 "—"

**总体评分规则**: 85 = 已完成步骤得分的平均值。

### 6.9 AI 实训助手（右侧面板）

**通信方式**: 前端模拟。内置 5 条硬编码回复，随机选取。

**回复库**:

| 序号 | 回复内容 |
|------|---------|
| 1 | 场地检查需要关注：① 地面平整度±5mm ② 导航标线区域清洁 ③ 通道宽度满足转弯半径 ④ 避免强光直射 |
| 2 | AGV调试步骤：① 检查供电通讯 ② 启动控制台 ③ 下发空载指令 ④ 记录偏差 ⑤ 调整参数 ⑥ 复测 |
| 3 | 常见故障：定位偏差→清洁反光板；通讯中断→检查网络；急停触发→检查传感器；路径偏离→重新标定 |
| 4 | 设备安装注意事项：充电站远离水源、磁条水平安装、终端固定、线缆走线槽 |
| 5 | 验收报告应包含：场地检查记录+照片、安装过程记录、配置参数截图、调试数据、异常处理、验收结论 |

**UI 结构**:
```
.wb-ai-header: 🤖 "AI 实训助手" + "清除对话"按钮
.wb-ai-messages (滚动列表)
  ├── .ai-msg.ai (AI 消息): 头像 🤖 + 气泡 (左对齐)
  └── .ai-msg.user (用户消息): 头像 👤 + 气泡 (右对齐，绿色背景)
.wb-ai-input: textarea + "发送"按钮
```

**交互规则**:
1. 初始显示 3 条示例消息（AI 欢迎 + 用户提问 + AI 回答）
2. 输入文字按 Enter 或点击"发送" → 添加用户消息 → 1 秒后随机回复
3. Shift+Enter 换行，纯 Enter 发送
4. "清除对话" → 保留第一条 AI 欢迎消息，删除其余

---

## 7. 训练管理

### 7.1 设计思想

训练管理是教师端的核心操作区域，分为三个 tab：概览（查看整体情况）、任务管理（日常操作）、学员管理（查看个人）。任务管理采用两级结构：先选任务，再看该任务的小组进度看板。

### 7.2 Tab 切换机制

**HTML 结构**:

```
.view-tabs (按钮组)
  ├── button.view-tab.active[data-view="overview"] → 训练概览
  ├── button.view-tab[data-view="tasks"] → 任务管理
  └── button.view-tab[data-view="students"] → 学员管理

.view-content.active#overview-view
.view-content#tm-tasks-view       (注意：ID 前缀 tm- 避免与工程任务库冲突)
.view-content#students-view
```

**切换逻辑**:
1. 点击 `.view-tab` → 移除所有 tab 的 `active` + 所有 `.view-content` 的 `active`
2. 给点击的 tab 加 `active`
3. 匹配 `.view-content` 的 ID：尝试 `id === viewId` → `id === viewId + "-view"` → `id === "tm-" + viewId + "-view"`
4. 匹配到则加 `active`

**跨视图跳转**: 工程任务库卡片中的"课后管理"按钮 → 调用 `setupTeacherViewTabs()` 切换到 `tasks` tab + 定位到具体任务。

### 7.3 训练概览（#overview-view）

#### 统计卡片（4 个）

| 图标 | 标签 | 数值 | ID |
|------|------|------|-----|
| 📊 | 实训任务完成率 | 72% | 无需 ID，按顺序取 |
| 🎯 | 学生达标率 | 85% | |
| 📈 | 班级平均分 | 82.5 | |
| 📚 | 总实训任务 | 16 | |

#### 成绩等级分布图

```
.grade-stacked (6 行，每行一个能力单元)
  ├── grade-header (表头): 能力单元 / 等级占比 / 均分
  └── grade-row × 6
      ├── .grade-label = 能力名称
      ├── .grade-bar > 3 个 .grade-seg
      │   ├── .excellent (优秀 ≥90) - 绿色
      │   ├── .good (良好 75-89) - 青色
      │   └── .pass (及格 60-74 或 <60) - 黄色/橙色
      └── .grade-value = 平均分
```

**宽度计算规则**: 优秀率 25%、良好率 40%、及格率 25%、不及格率 10%。条格宽度 = 百分比 × 100%（总和 100%）。

### 7.4 任务管理（#tm-tasks-view）— 两级结构

#### 第一级：任务列表（#tl-view）

##### 筛选栏（.tl-filter）

| 组件 | ID | 选项 |
|------|----|------|
| 能力单元 | `#tl-unit` | 全部/规划设计/场地部署/设备装调/机器人训练/设备维护/运作分析 |
| 状态 | `#tl-status` | 全部/未开始/进行中/已完成 |
| 班级 | `#tl-class` | 全部/物流工程2301班/物流工程2302班 |
| 搜索 | `#tl-search` | placeholder="搜索任务名称..." |
| 新建任务 | `#tl-add-task` | 按钮 |

**筛选交互**: 任何筛选器变化 → 刷新列表（当前为 Toast 模拟）。

##### 任务列表表格（.tl-table）

```
.tl-row.tl-head: 任务名称 / 能力单元 / 状态 / 班级 / 完成/总人数 / 平均分 / 操作
.tl-row × N (每个任务一行)
```

**状态标签**:
- `em.status.in-progress` → 进行中（橙色文字）
- `em.status.completed` → 已完成（绿色文字）
- `em.status.pending` → 未开始（灰色文字）

**操作列**:
1. "📋 小组进度" 按钮 → 切换至第二级（`.tasks-view-board` 类）
2. `⋯` 更多菜单 → 任务编辑 / 删除任务

##### 分页
```
.task-footer
  ├── span: "共 16 条记录"
  └── .pagination: ‹ 1 2 3 ›
```

**进入小组进度看板**: 点击"小组进度"按钮 → 读取当前行的任务名称、能力单元和班级 → 填充到二级标题 → 给 `#tm-tasks-view` 添加 `tasks-view-board` 类。

#### 第二级：小组进度看板（#gb-view）

##### 返回栏

```
.gb-back-bar
  ├── "← 返回任务列表" 按钮 → 移除 tasks-view-board 类
  ├── .gb-title-area: h2 + .wb-tag(能力单元) + .wb-duration(班级)
  └── "导出进度" 按钮
```

##### 进度概要卡片（4 个）

| 标签 | 数据 | 条件 |
|------|------|------|
| 总小组数 | 6 | 固定硬编码 |
| 平均完成率 | 57% | 所有小组进度的平均值 |
| 已完成小组 | 2 | 进度=100%的小组数 |
| ⚠️ 需关注小组 | 2 | 有步骤超时/进度<30%的小组数，`.highlight` 类 |

##### 小组进度看板矩阵（.tm-board）

**表头**:
```
.tm-board-header
  小组 | 📖 理论学习 | 1 场地检查 | 2 设备安装 | 3 系统配置 | 4 调试运行 | 5 验收报告 | 🏁 总结 | 整体进度 | 操作
```

**每行代表一个小组成员**（6 行）：

**步骤格状态规则**:

| CSS 类 | 状态 | 示例 |
|--------|------|------|
| `.tm-step-col.completed` | 已完成已评分 | ✅ 88分 (绿色背景) |
| `.tm-step-col.active` | 已完成待评分 | ⏳ 待评分 (橙色背景) + 红点 `.tm-urgent` |
| `.tm-step-col.pending` | 未开始 | — (灰色) |
| `.tm-step-col.delayed` | 已超时 | ⚠️ 已超时 (红色背景) |

**进度列**:
```
.tm-avg-col
  ├── .tm-progress-bar > i (宽度百分比)
  └── b (百分比数字)
```

**操作列**: "评分"按钮 + "查看"按钮

**警告行**: `.tm-group-row.warning` + `.tm-warn-tag` 标签"卡点"

**6 组数据**:

| 小组 | 组长 | 进度 | 状态 | 有待评分步骤 |
|------|------|------|------|-------------|
| 第一组 | 张晓琳 | 57% | 正常 | step3 |
| 第二组 | 陈佳雯 | 71% | 正常 | step4 |
| 第三组 | 王浩然 | 28% | ⚠️ 卡点(step2超时) | — |
| 第四组 | 刘宇飞 | 85% | 正常 | step5 |
| 第五组 | 张伟 | 28% | ⚠️ 卡点 | step2 |
| 第六组 | 李明轩 | 100% | 全部完成 | — |

### 7.5 评分弹窗（.tm-modal-overlay）

#### 打开条件
点击任何小组行的"评分"按钮 → 弹窗显示该小组名称（读取 `.tm-group-label b` 文本）。

#### 弹窗结构

```
.tm-modal (560px 宽，最大高度 80vh)
  ├── .tm-modal-head: h3="评分 · 第一组" + × 关闭按钮
  └── .tm-modal-body (可滚动)
      ├── .tm-step-score-card × 7 (每个步骤一个)
      │   ├── .tm-step-score-header: b=步骤名 + status
      │   ├── .tm-step-score-files: 已上传文件列表
      │   └── (仅 active 卡片) .tm-score-input-row
      │       ├── label "评分（0-100）"
      │       ├── input[type=number] (0-100)
      │       ├── textarea (评语，可选)
      │       └── "提交评分" 按钮
      └── ...
```

#### 评分卡片状态

| 类 | 状态 | status 文本 |
|----|------|------------|
| `.tm-step-score-status.scored` | 已评分 | "已评分 N分" |
| `.tm-step-score-status.pending` | 待评分 | "待评分" |
| `.tm-step-score-card.active` | 当前正在评分 | 高亮边框 + 显示输入框 |

#### 提交评分规则

1. 验证输入值在 0-100 之间，否则 Toast"请输入0-100的分数"
2. 更新状态: `status.className = "scored"` + `status.textContent = "已评分 N分"`
3. 移除 `.active` 类
4. 清空 input
5. Toast"评分成功: {小组} - {步骤名}：{N}分"

#### 关闭弹窗
- 点击 × 按钮
- 点击遮罩层（.tm-modal-overlay）

### 7.6 学员管理（#students-view）

**tab 切换规则**: 同上，由 `.view-tab[data-view="students"]` 控制。

**学员列表结构**（每行一个学员）:

```
.student-row
  ├── .student-avatar (头像缩写)
  ├── .student-info: b(姓名) + small(学号)
  ├── .student-group: 小组名
  └── .student-cap × 6 (每个能力一条迷你进度条)
```

**6 个能力条 ID**: `#student-cap-planning`, `#student-cap-site`, `#student-cap-equip`, `#student-cap-robot`, `#student-cap-maintain`, `#student-cap-analysis`

---

## 8. 企业中心

### 8.1 布局

```
.ent-hero (企业选择 + 统计 + 流程步骤)
.ent-section × 3
  ├── 在招岗位与训练覆盖 (表格)
  ├── 学员学情与人才匹配 (卡片网格)
  └── 代培养与招聘计划 (卡片网格)
```

### 8.2 企业信息头（.ent-hero）

**左侧**:
- "企业中心" 标题
- 描述语: "企业发布用人需求 → 平台拆解为能力单元 → 学员按岗位训练 → 数据实时回传 → 企业监控学情 → 不定时线上招聘 → 闭环迭代"
- 流程步骤: 5 步流（.flow-step），当前激活第 1 步 `.flow-step.active`

**右侧**:
- 企业选择下拉: 京东物流·上海 / 顺丰科技·深圳 / 菜鸟网络·杭州
- 4 个统计卡片:

| 标签 | 数值 | 类 |
|------|------|------|
| 在招岗位 | 12 | — |
| 累计入职 | 28 | — |
| 在训学员 | 42 | — |
| 能力缺口 | 3 | `.warn` |

### 8.3 在招岗位表

**表头**: 岗位名称 / 地点 / 薪资 / 人数 / 到岗 / 技能要求 / 训练覆盖 / 已匹配 / 操作

**3 行数据**:

| 岗位 | 地点 | 薪资 | 热招标签 | 训练覆盖 | 匹配 |
|------|------|------|----------|----------|------|
| 智能物流设备实施工程师 | 上海 | 12-18K | `.green-tag` "热招" | 88% | 12人 |
| 物流机器人装调工程师 | 深圳 | 15-22K | `.blue-tag` "急聘" | 76% | 8人 |
| 智慧仓规划助理工程师 | 杭州 | 10-15K | `.violet-tag` "常规" | 82% | 6人 |

**警告行**: 第三行带 `.ent-row-warn`（能力缺口标记）

**能力缺口栏**: `.ent-gap-bar` 列出缺失能力项 + "反馈给平台"按钮

### 8.4 学员匹配卡片网格（.ent-student-grid）

每个学生卡片结构:

```
.ent-student-card
  ├── .ent-student-card-top: 头像 + 姓名/学校 + 状态pill
  ├── .ent-student-card-body
  │   ├── 匹配岗位 + 匹配度 (match-high/match-medium/match-low)
  │   └── 3 条 .ent-mini-bar (技能名称 + 进度条)
  └── (warn 状态) .ent-warn-msg
```

**状态 pill**:

| 类 | 文本 | 含义 |
|----|------|------|
| `.status-pill.ready` | 可招聘 | 绿色 |
| `.status-pill.training` | 训练中 | 蓝色 |
| `.status-pill.stall` | 停滞预警 | 红色，连续7天无记录 |

**匹配度颜色**:

| 类 | 范围 |
|----|------|
| `.match-high` | ≥85% (#087f78绿) |
| `.match-medium` | 70-84% (#a6671a橙) |
| `.match-low` | <70% (#c43a3a红) |

### 8.5 代培养与招聘计划（.ent-bottom-grid）

4 张卡片，两种类型：

**定向班卡片**:
```
.ent-bottom-card
  ├── .ent-bottom-card-icon (企业缩写)
  ├── b = 班级名称 + 状态标签 (进行中/筹备中)
  ├── 元数据: 时间 / 学员数 / 导师
  ├── 进度条
  └── small = 备注
```

**招聘会卡片**:
```
.ent-bottom-card
  ├── .ent-bottom-card-icon (日期)
  ├── b = 招聘会名称 + 状态标签 (已确认)
  ├── 时间
  └── small = 岗位信息 + 预计面试人数
```

---

## 9. 能力画像

### 9.1 布局

```
page-title (标题 + 雷达图切换)
  ├── 左侧雷达图 (.profile-radar)
  ├── 右侧岗位适配度分布矩阵 (.profile-matrix-panel)
  ├── 岗位能力标准面板 (.position-standard-panel)
  └── 学生人才卡片列表 (.profile-talent-panel)
```

### 9.2 雷达图（.profile-radar）

6 个数据点（与训练中心能力单元一致）:

| 能力 | 数值 |
|------|------|
| 规划设计 | 68 |
| 场地部署 | 84 |
| 设备装调 | 76 |
| 机器人训练 | 52 |
| 设备维护 | 45 |
| 运作分析 | 61 |

绘制方法: SVG 多边形，六边形网格，每个顶点值对应能力百分比。

### 9.3 岗位适配度散点图（.profile-matrix）

**X 轴**: 岗位适配度 (0-100)
**Y 轴**: 训练进度 (0-100)

**学生分布点**（当前 7 个点）:

| 学生 | X(适配度) | Y(进度) | 级别 |
|------|-----------|---------|------|
| 王昕 | 92 | 88 | high |
| 张明 | 89 | 85 | high |
| 程致远 | 85 | 82 | high |
| 王晓领 | 74 | 70 | medium |
| 曹磊 | 48 | 46 | low |
| 蒋欣 | 45 | 43 | low |
| 唐琪 | 52 | 50 | low |

**颜色规则**:
- 级别 `high` → `--accent-teal`
- 级别 `medium` → `--accent-amber`
- 级别 `low` → `--accent-purple`

**tooltip**: hover 点显示学生姓名 + 适配度 + 进度 (`.point-tooltip`)

### 9.4 岗位能力标准面板

**当前选中岗位**: "智能物流设备实施工程师"

**能力权重与适配度**:

| 能力 | 权重 | 适配度 |
|------|------|--------|
| 规划设计 | 20% | 78% |
| 场地部署 | 25% | 84% |
| 设备装调 | 25% | 76% |
| 机器人训练 | 15% | 52% |
| 设备维护 | 10% | 45% |
| 运作分析 | 5% | 61% |

**整体匹配度**: 78% (加权平均)

### 9.5 学生人才库

**筛选器**: 岗位下拉 + 搜索框
**列表**: `.talent-card` 结构

```
.talent-card
  ├── .talent-avatar (头像缩写)
  ├── .talent-body
  │   ├── .talent-name = 姓名
  │   ├── .talent-meta = 学号 + 小组 + 最后训练日期
  │   └── .talent-skills = 6 个能力条
  ├── .talent-match: 百分比 + "匹配度" 标签
  └── .talent-actions: "查看画像" 按钮
```

**匹配度颜色**: 
- N ≥ 85: 绿色
- 70 ≤ N < 85: 橙色
- N < 70: 红色

---

## 10. 响应式规则

### 10.1 断点定义

| 断点 | 说明 | 主要变化 |
|------|------|----------|
| > 1180px | 桌面完整 | 三栏全显示 |
| ≤ 1180px | 窄桌面 | sidebar 宽度 210px；workbench 三栏变 200/1fr/280px |
| ≤ 900px | 平板 | sidebar 隐藏(hamburger)；训练中心 metrics 2 列；workbench 三栏变单栏；训练管理统计卡 2 列 |
| ≤ 620px | 手机 | 统计卡 1 列；workbench header 纵向堆叠；filter 换行 |

### 10.2 关键响应式规则

```
@1180px:
  .wb-body → grid-template-columns: 200px 1fr 280px

@900px:
  .app-shell → display:block (sidebar 隐藏)
  .sidebar → display:none
  .main → grid-column:auto
  .view → padding:20px
  .hero → 1 列
  .metrics-grid → 2 列
  .dashboard-grid, .lower-grid, .profile-grid → 1 列
  .wb-body → 单列 grid (steps + content + ai 纵向)
  .wb-steps → 水平滚动 (.wb-step-list 变 flex)
  .wb-ai → 底部 300px max-height (border-top)
  .wb-progress-bar → width:120px

@620px:
  .metrics-grid, .task-grid → 1 列
  .wb-header → flex-direction:column
  .wb-steps → 更小水平滚动
  .wb-ai → 250px max-height
  .upload-area → padding:24px 16px
  .player-placeholder → flex-direction:column
```

---

## 11. Mock 数据规范

### 11.1 AI 回复数据

位置: `app.js` → `aiReplies` 对象

```javascript
const aiReplies = {
  "分析 P-03 偏差原因": "...",
  "生成复测指导建议": "...",
  "检查当前参数设置": "..."
};
```

**工作台 AI 回复**: `app.js` → `aiReplies` 数组（5 条 string）

### 11.2 步骤评分数据

位置: `index.html` → `#tm-modal` 内的 `.tm-step-score-card`

**7 个步骤评分规则**:
- theory: 已评分 85分 → 文件: 学习时长45分钟 + 答题正确率92%
- step1: 已评分 92分 → 文件: 场地全景.jpg + 地面标线细节.jpg + 场地检查报告.docx
- step2: 已评分 88分 → 文件: 安装过程1.jpg + 安装过程2.jpg + 安装过程.mp4
- step3: 待评分 → 文件: 配置界面截图1.jpg + 配置界面截图2.jpg + 参数配置记录.xlsx
- step4/step5/summary: 无数据（依赖实际提交）

### 11.3 AI 学情洞察

位置: `#ai-insight-text` 的静态 innerHTML

### 11.4 各视图模拟数据来源对照

| 页面 | 数据来源 | 模拟方式 |
|------|---------|----------|
| 训练中心 | 静态 HTML + CSS 百分比 | 硬编码在 HTML 中 |
| 工程地图 | 静态 HTML | 硬编码 |
| 工程任务库 | 42 个 task-card | 硬编码 |
| 任务工作台 | 静态 HTML + 前端步骤切换 | `switchToStep()` 函数 |
| 训练管理 | 静态 HTML + 弹窗交互 | 硬编码 + JS DOM 操作 |
| 企业中心 | 静态 HTML | 硬编码 |
| 能力画像 | 静态 HTML | 硬编码 |

---

## 12. 后端 API 接口定义（待实现）

### 12.1 数据接口清单

| 接口 | 方法 | 用途 | 关联页面 |
|------|------|------|----------|
| /api/dashboard/stats | GET | 4 个统计卡片数据 | 训练中心 |
| /api/dashboard/capabilities | GET | 6 个能力达成度 | 训练中心 |
| /api/dashboard/activities | GET | 最近动态列表 | 训练中心 |
| /api/dashboard/current-task | GET | 当前进行任务 | 训练中心 |
| /api/tasks/list | GET | 任务列表(支持筛选) | 工程任务库 |
| /api/tasks/:id/progress | GET | 任务小组进度数据 | 训练管理 |
| /api/tasks/:id/groups/:gid/score | POST | 提交评分 | 训练管理 |
| /api/enterprise/jobs | GET | 在招岗位列表 | 企业中心 |
| /api/enterprise/students | GET | 学生匹配数据 | 企业中心 |
| /api/profile/radar | GET | 能力雷达图数据 | 能力画像 |
| /api/profile/students | GET | 学生人才库 | 能力画像 |
| /api/workbench/:id/steps | GET | 工作台步骤数据 | 任务工作台 |
| /api/workbench/:id/upload | POST | 文件上传 | 任务工作台 |
| /api/ai/insight | GET | AI 学情洞察 | 训练中心 |
| /api/ai/chat | POST | AI 助手对话 | 任务工作台 |

### 12.2 典型 API 响应格式

```json
// GET /api/dashboard/stats
{
  "trainingTasks": { "value": 24, "unit": "项", "change": "+4" },
  "positionRate": { "value": 78, "completedCount": 186 },
  "trainingHours": { "value": 326, "onlineCount": 28 },
  "pendingReview": { "value": 6, "change": "+2" }
}

// GET /api/tasks/:id/groups
{
  "taskId": "task-agv",
  "taskName": "AGV入库作业场景部署与调试",
  "groups": [
    {
      "id": "g1",
      "name": "第一组",
      "leader": "张晓琳",
      "progress": 57,
      "hasWarning": false,
      "steps": [
        { "step": "theory", "status": "completed", "score": 85 },
        { "step": "step1", "status": "completed", "score": 92 },
        { "step": "step2", "status": "completed", "score": 88 },
        { "step": "step3", "status": "pending", "score": null },
        { "step": "step4", "status": "pending", "score": null },
        { "step": "step5", "status": "pending", "score": null },
        { "step": "summary", "status": "pending", "score": null }
      ]
    }
  ]
}

// POST /api/tasks/:id/groups/:gid/score
// Request
{
  "step": "step3",
  "score": 85,
  "comment": "操作规范，参数配置准确"
}
// Response
{ "success": true, "newAverage": 82 }
```

---

## 附录 A: 项目文件结构

```
教师7-2/
  ├── index.html        # 全部 7 个视图的 HTML 结构 (~4400 行)
  ├── styles.css         # 全部样式 + 3 个响应式断点 (~3300 行)
  ├── app.js             # 全部交互逻辑: 导航 / Tab / 工作台 / 评分 / AI 助手 (~1700 行)
  ├── PRD-*.md           # 本需求文档
```

## 附录 B: 开发注意事项

1. **ID 唯一性**: 工程任务库的 section 和训练管理的 tab 内容都曾使用 `id="tasks-view"`，后续改为 `#tm-tasks-view` 避免冲突。
2. **CSS 优先级**: `.workbench-view` 的 `display:flex` 会覆盖 `.view` 的 `display:none`，必须通过 `.workbench-view.active` 控制显隐。
3. **data-jump vs data-view**: `data-jump` 用于非导航栏的跨视图跳转（如卡片内的"查看任务"按钮），`data-view` 仅用于侧边栏导航按钮。
4. **文件上传兼容性**: 拖拽上传使用 `DataTransfer` API，需要注意 IE 兼容性（当前仅支持现代浏览器）。
5. **AI 助手**: 当前为纯前端模拟，后端对接后需替换 `sendAiMessage()` 函数中的 `setTimeout` 为 `fetch('/api/ai/chat')` 异步请求。
6. **评分弹窗实例化**: 当前只有一个弹窗模板，打开时动态替换小组名称。如果多个教师同时操作，需要注意状态隔离。
