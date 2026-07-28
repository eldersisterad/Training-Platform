# 智慧物流工程师训练平台（教师端）— 开发需求规格说明书

> **版本**: v1.1  
> **日期**: 2026-07-06  
> **适用对象**: UI 设计师、前端开发工程师、后端开发工程师  
> **文档定位**: 本项目为单页应用(SPA)，所有视图在同一 HTML 文件中通过 CSS display 控制切换。本文档遵循 **"先读取完整代码，再输出逐条规则"** 的原则，每个需求都对应了具体的 HTML 结构、JS 交互逻辑和 CSS 表现规则。

> ⚠️ **v1.1 更新说明**：本次更新同步了代码实现中的所有功能变更，包括：① 训练中心新增「全学院统计」模式；② 能力画像页重构（散点图替代雷达图 + 摘要卡片 + CSV导出 + 学生画像弹窗）；③ 训练管理概览视图新增能力单元卡片展开/收起；④ 学员管理完全重构（班级/分组树形结构 + CRUD）；⑤ 新增全局 AI 悬浮助手「小风 Windy」；⑥ 任务工作台新增教师指导流程；⑦ 工程任务库卡片新增「进度管理」按钮；⑧ 训练管理任务进度看板新增个人/小组维度切换。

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
13. [AI 悬浮助手「小风 Windy」](#13-ai-悬浮助手小风-windy)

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

### 1.5 手机端导航规则

**汉堡菜单**: 屏幕 ≤ 900px 时，侧边栏默认隐藏。`.hamburger-btn` (#hamburger-btn) 出现在顶栏左侧，点击后切换 `sidebar.mobile-open`，同时显示 `.sidebar-overlay`（遮罩层）。点击遮罩层关闭侧边栏。

---

## 2. 全局 UI 组件规范

### 2.1 视觉令牌来源

- 本项目所有视觉令牌与交互表现，统一继承当前工程内已落地的设计系统。
- PRD 仅约束结构、组件关系、状态语义与交互规则，具体视觉参数由现有工程实现承接。

### 2.2 全局组件

| 组件 | CSS 类 | 说明 |
|------|--------|------|
| Panel 卡片 | `.panel` | 标准卡片容器，8px 圆角，带阴影，内边距 20px |
| Panel 头部 | `.panel-head` | flex 行，含 `.eyebrow`(小字标签) + `h2`(标题) |
| 主要按钮 | `.primary-button` | 主操作按钮，圆角 8px，具备 hover 状态 |
| 描边按钮 | `.outline-button` | 描边型按钮，用于次级操作 |
| inline 操作 | `.primary-inline-action` | 小尺寸强调按钮，用于卡片内操作 |
| 标签 | `.tag` | 小圆角标签，组合 `.violet-tag` / `.lime-tag` / `.blue-tag` 等 |
| 进度条 | `.progress` | 6px 高，含轨道与进度值子元素 `i` |
| 面包屑小字 | `.eyebrow` | `10px` 字号，大写字母间距 |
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
选项: 🏫 全学院统计（默认）/ 🏫 物流工程2301班 / 2302班 / 2303班 / 智慧物流2301班
```

**数据来源**: 下拉列表选项值即班级名，切换后全局所有数据需要刷新。

**全学院统计模式**: 当选择「全学院统计」时，仪表盘展示全院汇总数据：
- 统计卡片：任务 96 项、岗位达成率 76%、训练时长 1258 小时、待批阅 23 份
- AI 学情洞察：改为全院维度的文本
- 能力热区标题改为「学院工程能力热区」
- 人岗匹配度标题改为「学院人岗匹配度」
- 动态列表标题改为「学院最近动态」
- 当前任务标题改为「当前热门任务」

**切换逻辑**: `#dash-class-select change` 事件 → 判断 value 是否为"全学院" → 加载 `collegeDashData` 或 `classDashData` → 通过 `syncAll(className)` 同步训练中心和能力画像页的摘要数据。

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
| 趋势图 | SVG sparkline 折线图（带趋势区域） |
| 操作按钮 | "继续训练 →" → `data-jump="tasks"` |

**数据规则**: 24 项 = 全部能力单元下所有任务的总数。`+4` = 本周较上周新增数量，变化值使用语义化状态样式区分升降。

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
| 按钮 | "前往批阅 →" → `data-jump="tasks"`，使用强调操作样式 |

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

| 岗位 | 匹配度 |
|------|--------|
| 智慧物流设备工程师 | 82% |
| 物流机器人装调工程师 | 68% |
| 智慧仓规划助理工程师 | 74% |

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

| 列 | 能力单元 | 达成度 | 样式标识类 |
|----|----------|--------|------------|
| 1 | 规划设计 | 68% | `.unit-1` |
| 2 | 场地部署 | 84% | `.unit-2.featured` |
| 3 | 设备装调 | 76% | `.unit-3` |
| 4 | 机器人训练 | 52% | `.unit-4` |
| 5 | 设备维护 | 45% | `.unit-5` |
| 6 | 运作分析 | 61% | `.unit-6` |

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
              ├── "进度管理" (secondary-action)       ← **v1.1 新增按钮**
              ├── "课后管理" (secondary-action)
              ├── "查看任务" (primary-inline-action) → data-jump="workbench"
              └── 更多操作 ⋮ (task-more-wrapper > task-more-menu)
```

**更多操作菜单**:
- 任务编辑 → `data-action="edit-task"`
- 删除任务 → `data-action="delete-task"` (带 `.danger` 类，危险操作样式)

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
- `dragover`: 进入拖拽激活态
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
  └── .ai-msg.user (用户消息): 头像 👤 + 气泡 (右对齐，强调态样式)
.wb-ai-input: textarea + "发送"按钮
```

**交互规则**:
1. 初始显示 3 条示例消息（AI 欢迎 + 用户提问 + AI 回答）
2. 输入文字按 Enter 或点击"发送" → 添加用户消息 → 1 秒后随机回复
3. Shift+Enter 换行，纯 Enter 发送
4. "清除对话" → 保留第一条 AI 欢迎消息，删除其余

### 6.10 教师指导流程（新增）

工作台右侧面板新增教师指导功能，用于教师在教学过程中查看学生进度并提供指导建议。

**7 步指导流程**，对应 `stepContent` 对象和 `selectStep()` 函数：

| 步骤 | 名称 | 指导目标 |
|------|------|----------|
| 1 | 理解任务与作业流程 | 核对企业场景背景、训练目标与小组分工，判断学生是否真正理解任务边界 |
| 2 | 场地与设备安全检查 | 查看训练区域、AGV、工作站、充电站及安全防护设施的检查结果与过程记录 |
| 3 | 场地标识与路径确认 | 核对学生对区域标识、行驶路径和关键作业点位的确认记录 |
| 4 | AGV 设备配置与点位标定 | 聚焦班组在 AGV 基础参数配置和关键点位标定中的规范性与误差控制 |
| 5 | 执行入库作业测试 | 检查学生是否顺利下发入库任务，并观察 AGV 从工作站到目标货位的完整运行表现 |
| 6 | 异常记录与问题处理 | 关注学生是否能识别定位、通信或避障异常，并给出可验证的原因分析 |
| 7 | 成果整理与任务提交 | 检查部署照片、调试视频、参数表、异常记录与任务报告是否完整可追溯 |

**教师操作按钮**:
- `#complete-step` "完成本步骤指导" → Toast"本步骤指导已发送"
- `#save-draft` "保存草稿" → Toast"草稿保存成功"
- `#add-point` "添加复核记录" → 在 `.data-table` 中新增一行记录

**AI 教学回复**: `aiReplies` 对象包含 3 条特定场景的回复：
- "分析 P-03 偏差原因" → 返回偏差分析结果
- "生成复测指导建议" → 返回复测步骤指导
- "检查当前参数设置" → 返回参数检查建议

**快速提问按钮** (`.quick-prompts`): 预设 3 个快速问题按钮，点击后自动发送到聊天区。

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
      ├── .grade-bar > 4 个 .grade-seg
      │   ├── .excellent (优秀 ≥90) - 优秀态
      │   ├── .good (良好 80-89) - 青色
      │   ├── .pass (及格 60-79) - 黄色
      │   └── .fail (不及格 <60) - 风险态
      └── .grade-avg = 平均分
```

**宽度计算规则**: 每个 segment 宽度 = 该等级人数占比 × 100%，总和 100%。

#### 任务状态分布图（新增）

```
.stacked-chart (6 行，每行一个能力单元)
  ├── .stacked-row.stacked-header: 能力单元 / 任务进度 / 完成
  └── .stacked-row × 6
      ├── .stacked-label = 能力名称
      ├── .stacked-bar > 3 个 .stacked-seg
      │   ├── .completed (已完成) - 完成态
      │   ├── .in-progress (进行中) - 进行态
      │   └── .pending (未开始) - 待开始态
      └── .stacked-count = "完成数/总数"

图例: .stacked-legend > 已完成 / 进行中 / 未开始
```

#### 能力单元汇总卡片（新增）

在统计图表下方，新增 6 个能力单元卡片（.unit-card），每个卡片可展开查看子单元和具体任务：

```
.unit-list
  └── .unit-card × 6 (每个能力单元一个)
      ├── .unit-header
      │   ├── .unit-icon (不同语义样式)
      │   ├── .unit-info: b(能力单元名) + span("包含 N 个子单元 · M 个实训任务")
      │   ├── .unit-stats: 完成率 + 平均分
      │   └── .expand-btn: ▼/▶ 展开/收起
      ├── .sub-unit-list (默认隐藏，展开后显示)
      │   └── .sub-unit-card × N
      │       ├── .sub-unit-row
      │       │   ├── .sub-unit-info: b(子单元名) + span(归属 + 任务数)
      │       │   ├── .sub-unit-stats: 完成人数/总人数 + 平均分 + 未达标人数
      │       │   └── .toggle-tasks-btn: "展开任务 ▼"
      │       └── .sub-unit-tasks (默认隐藏，展开后显示)
      │           └── .task-item × N
      │               ├── .task-item-info: b(任务名) + span(完成数/总人数 · 平均分 · 状态标签)
      │               └── .task-item-actions: 课后管理 + 学生管理 按钮
      └── ...
```

**交互规则**:
1. 点击 `.expand-btn` → 切换 `.sub-unit-list` 的 `.show` 类，按钮文本在 ▼/▶ 之间切换
2. 点击 `.toggle-tasks-btn` → 切换 `.sub-unit-tasks` 的 `.show` 类
3. 点击课后管理按钮 → 打开课后管理模态框
4. 点击学生管理按钮 → Toast 提示

**JS 函数**:
- `setupUnitExpand()` — 控制能力单元展开/收起
- `setupSubUnitJump()` — 子单元点击跳转到任务管理 view
- `setupSubUnitTasksToggle()` — 子单元任务列表展开/收起
- `setupTaskFilterCascade()` — 能力单元 → 子单元级联筛选联动

#### 级联筛选器（新增）

位于概览视图顶部筛选区：

```
#filter-unit (能力单元下拉)
  ├── 全部 / 规划设计 / 场地部署 / 设备装调 / 机器人训练 / 设备维护 / 运作分析

#filter-sub-unit (子单元下拉，联动更新)
  ├── 根据选中的能力单元动态更新选项
  └── 映射关系: 
      全部 → [全部, 布局规划与仿真, 实施准备与计划, 设施与系统部署, 设备安装与调试, 机器人基础操作, 设备巡检与维护, 数据分析与优化]
      规划设计 → [全部, 布局规划与仿真]
      场地部署 → [全部, 实施准备与计划, 设施与系统部署]
      设备装调 → [全部, 设备安装与调试]
      机器人训练 → [全部, 机器人基础操作]
      设备维护 → [全部, 设备巡检与维护]
      运作分析 → [全部, 数据分析与优化]
```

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
- `em.status.in-progress` → 进行中（进行态文本）
- `em.status.completed` → 已完成（完成态文本）
- `em.status.pending` → 未开始（待开始态文本）

**操作列**:
1. "📋 进度管理" 按钮 → 切换至第二级（`.tasks-view-board` 类）
2. `⋯` 更多菜单 → 任务编辑 / 删除任务

##### 分页
```
.task-footer
  ├── span: "共 16 条记录"
  └── .pagination: ‹ 1 2 3 ›
```

**进入小组进度看板**: 点击"进度管理"按钮 → 读取当前行的任务名称、能力单元和班级 → 填充到二级标题 → 给 `#tm-tasks-view` 添加 `tasks-view-board` 类。

#### 第二级：小组/个人进度看板（#gb-view）

##### 维度切换（v1.1 新增）

进度看板支持**个人视图**和**小组视图**两种维度，通过 `.tm-mode-switch` 切换：

```html
<div class="tm-mode-switch">
  <span class="tm-mode-label">查看维度：</span>
  <span class="tm-mode-btn active" data-mode="student">个人视图</span>
  <span class="tm-mode-btn" data-mode="group">小组视图</span>
</div>
```

**默认状态**: 个人视图激活（`.tm-mode-btn[data-mode="student"]` 带 `.active` 类）。

##### 返回栏

```
.gb-back-bar
  ├── "← 返回任务列表" 按钮 → 移除 tasks-view-board 类
  ├── .gb-title-area: h2 + .wb-tag(能力单元) + .wb-duration(班级)
  └── "导出进度" 按钮
```

##### 进度概要卡片（4 个 × 2 套）

看板包含两套摘要卡片，通过 `data-mode` 属性区分，`switchBoardMode()` 控制显隐：

**小组维度** (`#tm-summary-group`, data-mode="group"):

| 标签 | 数据 | 条件 |
|------|------|------|
| 总小组数 | 6 | 固定硬编码 |
| 平均完成率 | 57% | 所有小组进度的平均值 |
| 已完成小组 | 2 | 进度=100%的小组数 |
| ⚠️ 需关注小组 | 2 | 有步骤超时/进度<30%的小组数，`.highlight` 类 |

**个人维度** (`#tm-summary-student`, data-mode="student"):

| 标签 | 数据 | 条件 |
|------|------|------|
| 总人数 | 24 | 固定硬编码 |
| 平均完成率 | 62% | 所有学生进度的平均值 |
| 已完成 | 8 | 进度=100%的学生数 |
| ⚠️ 需关注 | 5 | 进度<30%或停滞的学生数 |

##### 进度看板矩阵（.tm-board）

**表头**:
```
.tm-board-header
  小组/学生 | 📖 理论学习 | 1 场地检查 | 2 设备安装 | 3 系统配置 | 4 调试运行 | 5 验收报告 | 🏁 总结 | 整体进度 | 操作
```

**步骤格状态规则**:

| CSS 类 | 状态 | 示例 |
|--------|------|------|
| `.tm-step-col.completed` | 已完成已评分 | ✅ 88分 (完成态背景) |
| `.tm-step-col.active` | 已完成待评分 | ⏳ 待评分 (待处理态背景) + 提醒标记 `.tm-urgent` |
| `.tm-step-col.pending` | 未开始 | — (待开始态) |
| `.tm-step-col.delayed` | 已超时 | ⚠️ 已超时 (超时态背景) |

**进度列**:
```
.tm-avg-col
  ├── .tm-progress-bar > i (宽度百分比)
  └── b (百分比数字)
```

**操作列**: "评分"按钮 + "查看"按钮

**警告行**: `.tm-group-row.warning` + `.tm-warn-tag` 标签"卡点"

##### 小组维度数据（6 组）

行通过 `data-group` 属性标识，无 `data-mode` 属性（默认 group）：

| 小组 | 组长 | 进度 | 状态 | 有待评分步骤 |
|------|------|------|------|-------------|
| 第一组 | 张晓琳 | 57% | 正常 | step3 |
| 第二组 | 陈佳雯 | 71% | 正常 | step4 |
| 第三组 | 王浩然 | 28% | ⚠️ 卡点(step2超时) | — |
| 第四组 | 刘宇飞 | 85% | 正常 | step5 |
| 第五组 | 张伟 | 28% | ⚠️ 卡点 | step2 |
| 第六组 | 李明轩 | 100% | 全部完成 | — |

##### 个人维度数据（10 名学生，v1.1 新增）

行通过 `data-mode="student"` 属性标识，默认隐藏（`style="display:none"`），切换到个人视图时显示：

| 学生 | 进度 | 状态 | 有待评分步骤 |
|------|------|------|-------------|
| 张晓琳 | 85% | 正常 | step5 |
| 李思远 | 71% | 正常 | step4 |
| 王雅琪 | 57% | 正常 | step3 |
| 刘子轩 | 28% | ⚠️ 卡点(step2超时) | — |
| 陈佳雯 | 100% | 全部完成 | — |
| 赵明辉 | 42% | 正常 | step2 |
| 周文婷 | 28% | ⚠️ 卡点 | step2 |
| 吴佳豪 | 85% | 正常 | step5 |
| 孙悦琳 | 71% | 正常 | step4 |
| 郑凯文 | 14% | ⚠️ 卡点(step1超时) | — |

##### 维度切换逻辑（switchBoardMode）

```javascript
function switchBoardMode(mode) {
  // 1. 切换按钮激活态: modeBtns 遍历，active 加给 data-mode===mode 的按钮
  // 2. 切换汇总卡片: .tm-summary 根据 data-mode 显示/隐藏
  // 3. 切换看板行: 所有 .tm-board-row 根据 data-mode 显示/隐藏
  //    - 无 data-mode 的行默认为 group
  //    - data-mode="student" 的行仅在 student 模式显示
}
```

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

**布局**: 左侧班级/分组树形导航 + 右侧学员表格。完全重写为完整的 CRUD 管理体系。

#### 左侧班级管理面板（.class-sidebar）

```
.class-sidebar
  ├── .class-sidebar-header: b("班级管理") + #add-class-btn(＋ 新增班级)
  └── .class-list
      └── .class-block × N (4 个班级)
          ├── .class-item (点击切换班级)
          │   ├── .class-expand-btn: ▼/▶ 展开/收起分组
          │   ├── .class-icon: 🏫
          │   ├── .class-item-info
          │   │   ├── .class-item-name: 班级名称(如"物流工程 2301 班")
          │   │   └── .class-item-count: 人数(如"32 人")
          │   └── .class-item-delete: ✕ 删除班级
          └── .group-panel
              ├── .group-panel-header
              │   ├── span("分组")
              │   └── .add-group-btn(＋ 新增分组)
              ├── .group-item.active[data-group="all"]: 全部学员(带圆点标识)
              └── .group-item × N (具体分组)
                  ├── .group-dot (圆点标识)
                  ├── .group-name (分组名)
                  ├── .group-count (人数)
                  └── .group-delete-btn (✕ 删除分组)
```

#### 右侧学员表格（.student-data-table）

```
.student-table-wrapper
  ├── .student-toolbar
  │   ├── .student-toolbar-left
  │   │   ├── input[type="checkbox"]#select-all (全选)
  │   │   ├── span: "已选择 N 项"
  │   │   └── .student-toolbar-actions
  │   │       ├── 学员导入 ▼ (下拉菜单: 批量导入 / 其他任务导入)
  │   │       ├── 学员导出
  │   │       ├── 批量移动
  │   │       └── 批量导出
  │   └── .student-toolbar-right
  │       └── input.search-input#student-search (搜索姓名/学号)
  ├── table.student-data-table
  │   ├── thead
  │   │   └── tr: □ / 姓名 / 账号 / 学号 / 身份 / 所在分组 / 加入时间 / 操作
  │   └── tbody
  │       └── tr × N
  │           ├── td: checkbox
  │           ├── td: .student-name-cell: 头像缩写 + 姓名
  │           ├── td: 账号
  │           ├── td: 学号
  │           ├── td: .identity-tag (组长 / 组员)
  │           ├── td: 分组名
  │           ├── td: 加入时间
  │           └── td: .action-links
  │               ├── 取消组长
  │               ├── 移动分组
  │               ├── 移除课堂
  │               └── 编辑
  └── .table-footer
      ├── span: "共 N 名学生"
      └── .pagination: ‹ 1 2 3 ›
```

#### 模态框

**新增班级弹窗** (#add-class-modal):
```
输入: 班级名称 + 班级描述
操作: 确认添加 / 取消
```

**编辑学员弹窗** (#edit-student-modal):
```
输入: 姓名 / 账号 / 学号 / 身份(组长/组员下拉)
操作: 保存 / 取消
```

**批量移动弹窗** (#batch-move-modal):
```
选择: 目标班级下拉 + 目标分组下拉
操作: 确认移动 / 取消
```

#### 交互规则

1. **班级选择**: 点击 `.class-item` → 移除所有 active → 添加 active → 右侧表格显示该班级学员
2. **分组筛选**: 点击 `.group-item` → 过滤右侧表格显示该分组学员
3. **新增班级**: 点击 `#add-class-btn` → 打开 #add-class-modal → 输入信息 → 确认后添加
4. **删除班级**: 点击 `.class-item-delete` → 确认对话框（至少保留一个班级）→ 确认后删除
5. **新增分组**: 点击 `.add-group-btn` → 默认命名"新分组"→ 添加后显示
6. **删除分组**: 点击 `.group-delete-btn` → 确认后删除
7. **学员搜索**: `#student-search` 实时过滤姓名/学号
8. **全选**: `#select-all` checkbox 控制所有学员 checkbox
9. **学员导入**: 下拉菜单选择"批量导入"(上传文件) 或 "其他任务导入"
10. **学员导出/批量导出**: 导出当前列表至 CSV
11. **批量移动**: 选中学员 → 点击"批量移动" → 选择目标班级/分组 → 确认
12. **取消组长**: 将学员身份改为组员
13. **移动分组**: 打开分组选择弹窗
14. **移除课堂**: 确认后移除
15. **编辑**: 打开 #edit-student-modal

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
| `.status-pill.ready` | 可招聘 | 就绪态 |
| `.status-pill.training` | 训练中 | 进行态 |
| `.status-pill.stall` | 停滞预警 | 预警态，连续7天无记录 |

**匹配度分级**:

| 类 | 范围 |
|----|------|
| `.match-high` | ≥85% |
| `.match-medium` | 70-84% |
| `.match-low` | <70% |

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
page-title (标题 + 班级选择 + 岗位选择 + 导出能力档案)
profile-summary (4 张摘要卡片)
profile-main (2 列布局)
  ├── profile-left-col: 散点图 (.scatter-panel)
  │   ├── 学生岗位适配度分布 (.scatter-plot)
  │   └── 分级图例 (高适配/中等/待提升)
  └── profile-right-col:
      ├── 岗位能力标准面板 (.position-standard-panel)
      └── 学生人才卡片列表 (.profile-talent-panel)
```

### 9.2 摘要统计卡片（profile-summary）

4 张卡片，位于页面顶部，数据随班级切换联动刷新：

| 卡片 | 内容 | 示例数据 |
|------|------|----------|
| 1. 班级平均适配度 | 百分比 + 较上月变化 | 78% / 较上月 +4.2% |
| 2. 优秀学生 | 人数 + 达标线说明 | 6 / 适配度 ≥85% |
| 3. 待提升学生 | 人数 + 警戒线说明 | 4 / 适配度 <60% |
| 4. 总体学生数 | 人数 + 班级名称 | 32 / 物流工程 2301 班 |

**切换联动**: 班级选择器 change → `syncAll(className)` → 更新 `.profile-summary .summary-card` 中的 b 标签文本。

**班级数据映射**:

| 班级 | 平均适配度 | 优秀 | 待提升 | 总数 |
|------|-----------|------|--------|------|
| 全学院 | 78% | 22 | 18 | 116 |
| 物流工程2301班 | 78% | 6 | 4 | 32 |
| 物流工程2302班 | 74% | 4 | 6 | 28 |
| 物流工程2303班 | 81% | 7 | 3 | 30 |
| 智慧物流2301班 | 76% | 5 | 5 | 26 |

### 9.3 学生岗位适配度散点图（替代原雷达图）

**X 轴**: 岗位适配度 (0-100)
**Y 轴**: 训练进度 (0-100)

**分布点**（当前 18 个学生点）:

| 学生 | X(适配度) | Y(进度) | 级别 | 小组 |
|------|-----------|---------|------|------|
| 林一凡 | 88 | 85 | high | 远航小组 |
| 王昕 | 92 | 88 | high | 智行小组 |
| 张明 | 89 | 86 | high | 领航小组 |
| 李夏 | 87 | 84 | high | 智行小组 |
| 陈阳 | 91 | 89 | high | 领航小组 |
| 赵宁 | 86 | 83 | high | 远航小组 |
| 刘洋 | 75 | 72 | medium | 启航小组 |
| 周杰 | 78 | 74 | medium | 启航小组 |
| 吴涛 | 72 | 68 | medium | 智行小组 |
| 郑凯 | 76 | 71 | medium | 领航小组 |
| 孙悦 | 68 | 65 | medium | 远航小组 |
| 钱芳 | 70 | 67 | medium | 启航小组 |
| 冯伟 | 65 | 62 | medium | 智行小组 |
| 许婷 | 66 | 63 | medium | 领航小组 |
| 何丽 | 55 | 52 | low | 启航小组 |
| 曹磊 | 48 | 46 | low | 启航小组 |
| 蒋欣 | 45 | 43 | low | 远航小组 |
| 唐琪 | 52 | 50 | low | 智行小组 |

**分级规则**:
- `high` (适配度 ≥85)
- `medium` (适配度 60-84)
- `low` (适配度 <60)

**交互规则**:
1. **hover**: 显示 `.point-tooltip` 浮层，内容为"学生姓名 · 适配度 N% · 训练进度 N%"
2. **点击**: 打开学生画像模态框（`#student-modal`），显示该学生的详细信息
3. **聚类**: 当学生数量 > 25 时，邻近点自动聚合为聚类点，显示聚合数量数字，点击聚类点 Toast 显示聚类成员信息

**大规模适配**:
```javascript
function setupScatterPlotAdaptation() {
  // 1. 动态调整点大小: 学生数 > 15 时按比例缩小点尺寸
  // 2. 重叠检测: 距离 < 35px 的点归入同一聚类
  // 3. 聚类渲染: 隐藏原始点，创建 .student-point.cluster 聚合点
  // 4. 聚合点尺寸 = 40 + 成员数 × 4 px
}
```

**图例**: `.scatter-legend` > `<span><i class="high"></i>高适配</span><span><i class="medium"></i>中等</span><span><i class="low"></i>待提升</span>`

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

**筛选器**: 岗位下拉 + 搜索输入框
**列表**: `.talent-card` 结构

```
.talent-card
  ├── .talent-avatar (头像缩写)
  ├── .talent-body
  │   ├── .talent-name = 姓名
  │   ├── .talent-meta = 学号 + 小组 + 最后训练日期
  │   └── .talent-skills = 6 个能力条 (span × 6)
  ├── .talent-match
  │   ├── .match-pct = 匹配度百分比
  │   └── .match-label = "匹配度"
  └── .talent-actions
      └── .view-profile-btn = "查看画像"
```

**匹配度分级**: 
- `match-pct` 数值 ≥ 85: 高适配
- 70 ≤ 数值 < 85: 中等适配
- 数值 < 70: 待提升

**交互**: 点击"查看画像"按钮 → 打开学生画像模态框

### 9.6 学生画像模态框（新增）

**ID**: `#student-modal`

**触发方式**:
1. 点击散点图中的 `.student-point`
2. 点击人才库卡片中的 `.view-profile-btn`

**弹窗结构**:

```
#student-modal (模态框遮罩)
  └── .modal-content
      ├── .modal-header: h2(学生姓名) + #modal-close(✕ 关闭)
      ├── .modal-body
      │   ├── .modal-student-info
      │   │   ├── .modal-avatar (头像缩写)
      │   │   ├── b = 学生姓名
      │   │   └── span = "物流工程 2301 班 · 领航小组"
      │   ├── .modal-cap-chart (能力雷达图占位)
      │   ├── .modal-match-ring (岗位适配度环形进度条)
      │   ├── .modal-cap-list (6 个能力得分)
      │   └── .modal-tasks (最近训练任务列表)
      └── .modal-footer (关闭按钮)
```

**关闭方式**:
1. 点击 ✕ 按钮
2. 点击遮罩层
3. 按 ESC 键

**JS 函数**: `setupStudentModal()` — 处理打开/关闭/键盘事件

### 9.7 导出能力档案（新增）

**触发**: 点击 `#export-profile` 按钮

**导出内容**: CSV 格式，含 BOM 头（UTF-8 BOM），包含两个区域：
1. **班级概况**: 班级名称、目标岗位、整体适配度、各能力单元班级平均值
2. **学生明细**: 姓名、学号、岗位适配度、6 个能力得分

**JS 函数** (app.js 第 153-244 行):
```javascript
// 1. 读取当前班级、岗位名称
// 2. 读取整体适配度 (.pos-overall-value)
// 3. 遍历能力行 (.pos-cap-row) 获取各能力值
// 4. 遍历人才库卡片 (.talent-card) 获取学生数据
// 5. 生成 CSV 内容 (含 BOM)
// 6. 创建 Blob + 下载链接 → 自动下载
// 7. 文件名: `能力档案_{班级名}_{岗位名}_{日期}.csv`
```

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
| 训练中心 | 静态 HTML + CSS 百分比 | 硬编码在 HTML 中（含全学院/班级两套数据）|
| 工程地图 | 静态 HTML | 硬编码 |
| 工程任务库 | 42 个 task-card | 硬编码 |
| 任务工作台 | 静态 HTML + 前端步骤切换 | `switchToStep()` 函数 + `selectStep()` 教师指导流程 |
| 训练管理 | 静态 HTML + 弹窗交互 | 硬编码 + JS DOM 操作 + 班级/分组/学员 CRUD |
| 企业中心 | 静态 HTML | 硬编码 |
| 能力画像 | 静态 HTML + JS 动态渲染 | 散点图 / 摘要卡片 / 人才库 / CSV 导出 |

### 11.5 学员 CRUD 数据

学员数据存储在 `app.js` 的 `studentData` 对象中，按班级分组，每组含学员数组：

```javascript
const studentData = {
  "物流工程 2301 班": [
    { name: "林一凡", account: "linyf2024001", studentId: "2024001", role: "组长", group: "远航小组", joined: "2026-02-15" },
    // ... 共 32 名学员
  ],
  "物流工程 2302 班": [ /* 28 名学员 */ ],
  "物流工程 2303 班": [ /* 30 名学员 */ ],
  "智慧物流 2301 班": [ /* 26 名学员 */ ]
};
```

### 11.6 班级/分组数据

```javascript
const classData = [
  {
    name: "物流工程 2301 班",
    description: "物流工程专业三年级",
    groups: ["远航小组", "领航小组", "智行小组", "启航小组"]
  },
  // ... 4 个班级
];
```

### 11.7 AI 悬浮助手回复数据

```javascript
const replies = [
  '已为您分析班级数据，物流工程 2301 班当前在「设备维护」模块存在薄弱环节...',
  '根据学情数据，建议为 3 名预警学生推送《传感器基础排查》微课...',
  '当前班级整体达标率 78%，其中「场地部署」模块表现最好（84%）...',
  '已为您生成教学建议：① 针对薄弱模块推送专项微课...',
  '好的，已记录下来。您可以在「训练管理」中查看完整的班级分析报告。',
];
```

---

## 12. 后端 API 接口定义（待实现）

### 12.1 数据接口清单

| 接口 | 方法 | 用途 | 关联页面 |
|------|------|------|----------|
| /api/dashboard/stats | GET | 4 个统计卡片数据 | 训练中心 |
| /api/dashboard/capabilities | GET | 6 个能力达成度 | 训练中心 |
| /api/dashboard/activities | GET | 最近动态列表 | 训练中心 |
| /api/dashboard/current-task | GET | 当前进行任务 | 训练中心 |
| /api/dashboard/college-stats | GET | 全学院统计汇总数据 | 训练中心 |
| /api/tasks/list | GET | 任务列表(支持筛选) | 工程任务库 |
| /api/tasks/:id/progress | GET | 任务小组进度数据 | 训练管理 |
| /api/tasks/:id/groups/:gid/score | POST | 提交评分 | 训练管理 |
| /api/enterprise/jobs | GET | 在招岗位列表 | 企业中心 |
| /api/enterprise/students | GET | 学生匹配数据 | 企业中心 |
| /api/profile/scatter | GET | 岗位适配度散点图数据 | 能力画像 |
| /api/profile/students | GET | 学生人才库 | 能力画像 |
| /api/profile/export | GET | 导出能力档案 CSV | 能力画像 |
| /api/workbench/:id/steps | GET | 工作台步骤数据 | 任务工作台 |
| /api/workbench/:id/upload | POST | 文件上传 | 任务工作台 |
| /api/ai/insight | GET | AI 学情洞察 | 训练中心 |
| /api/ai/chat | POST | AI 助手对话 | 任务工作台 + AI悬浮助手 |
| /api/ai/teaching/reply | POST | AI 教学回复（教师指导） | 任务工作台 |
| /api/students/list | GET | 学员列表(支持班级/分组筛选) | 训练管理 |
| /api/students/crud | POST/PUT/DELETE | 学员增删改 | 训练管理 |
| /api/classes/list | GET | 班级列表 | 训练管理 |
| /api/classes/crud | POST/PUT/DELETE | 班级增删 | 训练管理 |
| /api/groups/list | GET | 分组列表 | 训练管理 |
| /api/groups/crud | POST/PUT/DELETE | 分组增删 | 训练管理 |
| /api/analytics/class-overview | GET | 学情概览数据 | 训练管理 |
| /api/analytics/grades | GET | 成绩管理数据 | 训练管理 |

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
  ├── index.html        # 全部 8 个视图的 HTML 结构 (~5600 行)
  ├── styles.css         # 全部样式 + 3 个响应式断点 (~3600 行)
  ├── app.js             # 全部交互逻辑: 导航 / Tab / 散点图 / CRUD / 教师指导 / AI 悬浮助手 (~2100 行)
  ├── PRD-*.md           # 本需求文档 (v1.1)
  ├── 产品汇报-*.md      # 产品汇报文档
  ├── 开发范围-*.md      # 开发范围说明
  └── 开发顺序.md         # 开发优先级安排
```

## 附录 B: 开发注意事项

1. **ID 唯一性**: 工程任务库的 section 和训练管理的 tab 内容都曾使用 `id="tasks-view"`，后续改为 `#tm-tasks-view` 避免冲突。
2. **CSS 优先级**: `.workbench-view` 的 `display:flex` 会覆盖 `.view` 的 `display:none`，必须通过 `.workbench-view.active` 控制显隐。
3. **data-jump vs data-view**: `data-jump` 用于非导航栏的跨视图跳转（如卡片内的"查看任务"按钮），`data-view` 仅用于侧边栏导航按钮。
4. **文件上传兼容性**: 拖拽上传使用 `DataTransfer` API，需要注意 IE 兼容性（当前仅支持现代浏览器）。
5. **AI 助手（工作台 & 悬浮助手）**: 当前均为纯前端模拟，后端对接后需替换 `setTimeout` 模拟回复为 `fetch('/api/ai/chat')` 异步请求。
6. **评分弹窗实例化**: 当前只有一个弹窗模板，打开时动态替换小组名称。如果多个教师同时操作，需要注意状态隔离。
7. **学员 CRUD 数据源**: 当前学员数据（`studentData`）和班级分组数据（`classData`）均为前端硬编码。后端对接后需替换为 API 调用，并注意 DOM 局部更新而非全量刷新。
8. **散点图聚类**: 当学生数量超过 25 时触发聚类（`setupScatterPlotAdaptation()`），当前 18 名学生不触发，但此阈值需与后端确认以适配真实班级规模。
9. **AI 悬浮助手面板**: `#aiPanel` 为全局固定定位（z-index: 100），需注意与其他模态框（评分弹窗、学生画像弹窗等）的层级冲突。建议统一管理 z-index 层级体系。
