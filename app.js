const pageNames = {
  dashboard: "训练中心",
  map: "工程地图",
  tasks: "工程任务库",
  workbench: "任务工作台",
  teacher: "训练管理",
  enterprise: "企业中心",
  profile: "能力画像"
};

const state = {
  currentStep: 4,
  completedSteps: 4
};

const stepContent = {
  1: ["理解任务与作业流程", "核对企业场景背景、训练目标与小组分工，判断学生是否真正理解任务边界。", "确保每个小组能准确复述入库作业流程，明确角色分工、任务边界和交付物要求。"],
  2: ["场地与设备安全检查", "查看训练区域、AGV、工作站、充电站及安全防护设施的检查结果与过程记录。", "确认学生完成安全检查清单，设备状态正常且现场符合训练条件。"],
  3: ["场地标识与路径确认", "核对学生对区域标识、行驶路径和关键作业点位的确认记录。", "确保现场标识完整、路径无障碍，关键点位与部署图一致。"],
  4: ["AGV 设备配置与点位标定", "聚焦班组在 AGV 基础参数配置和关键点位标定中的规范性、误差控制与复测质量。", "重点检查学生是否能准确识别工作站、等待点、转向点与充电站位置，定位误差是否控制在 ±20mm 以内，并给出有效修正。"],
  5: ["执行入库作业测试", "检查学生是否顺利下发入库任务，并观察 AGV 从工作站到目标货位的完整运行表现。", "连续完成 3 次无中断入库测试，形成可对比的运行时间、定位精度和任务结果记录。"],
  6: ["异常记录与问题处理", "关注学生是否能识别定位、通信或避障异常，并给出可验证的原因分析。", "形成完整异常记录，提出可执行的修正措施并完成复测。"],
  7: ["成果整理与任务提交", "检查部署照片、调试视频、参数表、异常记录与任务报告是否完整可追溯。", "提交结构完整、证据充分的工程任务成果包，进入教师评价流程。"]
};

const aiReplies = {
  "分析 P-03 偏差原因": "P-03 的 X 偏差为 +24mm，常见原因有三类：反光板遮挡、地图点位坐标录入偏差，或 AGV 到点减速参数过大。建议先清洁并检查定位标识，再执行低速复测。",
  "生成复测指导建议": "建议教师指导学生按以下顺序复测：① 将 AGV 手动移出点位 1 米；② 速度降至 0.5m/s；③ 重新下发到点任务；④ 连续测量 3 次；⑤ 记录均值并解释偏差原因。",
  "检查当前参数设置": "当前速度 1.2m/s、避障距离 450mm 均在建议范围内。进行点位精度复测时，可建议学生临时将运行速度调整为 0.5m/s，以减少制动距离带来的误差。"
};

function showView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  document.querySelector(`#${viewName}-view`)?.classList.add("active");
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });
  const breadcrumb = document.querySelector("#page-breadcrumb");
  if (breadcrumb) breadcrumb.textContent = pageNames[viewName] || "";
  window.scrollTo({ top: 0, behavior: "smooth" });
  // 手机端切换视图后关闭侧边栏
  document.querySelector(".sidebar")?.classList.remove("mobile-open");
  document.querySelector(".sidebar-overlay")?.classList.remove("open");
}

document.querySelectorAll(".nav-item[data-view]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

// ===== 汉堡菜单（手机端侧边栏切换） =====
const hamburgerBtn = document.getElementById("hamburger-btn");
const sidebar = document.querySelector(".sidebar");
const overlay = document.createElement("div");
overlay.className = "sidebar-overlay";
document.body.appendChild(overlay);

hamburgerBtn?.addEventListener("click", () => {
  sidebar?.classList.toggle("mobile-open");
  overlay.classList.toggle("open");
});

overlay.addEventListener("click", () => {
  sidebar?.classList.remove("mobile-open");
  overlay.classList.remove("open");
});

document.querySelectorAll("[data-jump]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.jump));
});

// 工程地图子能力单元点击跳转到工程任务库
document.querySelectorAll(".skill-node").forEach(node => {
  node.style.cursor = "pointer";
  node.addEventListener("click", () => {
    const column = node.closest(".map-column");
    const unitName = column?.querySelector(".map-unit b")?.textContent;
    showView("tasks");
    if (unitName) {
      const chip = document.querySelector(`.filter-chip[data-filter="${unitName}"]`);
      if (chip) {
        document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        filterTasks();
      }
    }
    const skillName = node.querySelector("b")?.textContent;
    if (skillName) {
      showToast("已筛选", `显示「${unitName}」相关任务`);
    }
  });
});

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active");
    filterTasks();
  });
});

document.querySelector("#task-search")?.addEventListener("input", filterTasks);

document.querySelectorAll(".career").forEach(career => {
  career.addEventListener("click", () => {
    document.querySelectorAll(".career").forEach(item => item.classList.remove("active"));
    career.classList.add("active");
    showToast("岗位路径已切换", career.querySelector("b").textContent);
  });
});

document.querySelectorAll(".step").forEach(step => {
  step.addEventListener("click", () => selectStep(Number(step.dataset.step)));
});

document.querySelectorAll(".task-action").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".task-card");
    showToast("任务详情已打开", card?.dataset.title || "工程任务");
  });
});

document.querySelectorAll(".portfolio-action").forEach(button => {
  button.addEventListener("click", () => showToast("证据包预览", "可继续接入教师详情页或弹窗"));
});

document.querySelectorAll(".segmented button").forEach(button => {
  button.addEventListener("click", () => {
    const group = button.parentElement;
    group.querySelectorAll("button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    showToast("筛选已切换", button.textContent.trim());
  });
});

document.querySelectorAll(".group-row:not(.group-head)").forEach(row => {
  row.addEventListener("click", () => {
    const table = row.parentElement;
    table.querySelectorAll(".group-row").forEach(item => item.classList.remove("selected"));
    row.classList.add("selected");
  });
});

[  
  ["#create-task-package", "任务包已创建", "可继续配置评价规则与发布范围"],
  ["#publish-task", "新任务已派发", "可继续配置班级、时间与评价量规"],
  ["#export-report", "班级报告已导出", "可接入实际导出逻辑"],
  ["#send-feedback", "过程指导已发送", "相关小组将收到教师提醒"],
].forEach(([selector, title, detail]) => {
  document.querySelector(selector)?.addEventListener("click", () => showToast(title, detail));
});

// ====== 能力画像导出 CSV ======
document.querySelector("#export-profile")?.addEventListener("click", () => {
  const skillOrder = ["规划设计", "场地部署", "设备装调", "机器人训练", "设备维护", "运作分析"];
  // 获取当前班级和岗位
  const classSelect = document.querySelector("#profile-class-select");
  const careerSelect = document.querySelector("#profile-career-select");
  const className = classSelect?.options[classSelect.selectedIndex]?.text || "班级";
  const careerName = careerSelect?.options[careerSelect.selectedIndex]?.text || "岗位";

  // 获取班级整体适配度
  const overallMatch = document.querySelector(".pos-overall-value")?.textContent?.replace(/\s/g, "") || "78%";

  // 获取各能力单元数据
  const capRows = document.querySelectorAll(".pos-cap-row");
  const capData = [];
  capRows.forEach(row => {
    const name = row.querySelector(".pos-cap-label b")?.textContent || "";
    const val = row.querySelector(".pos-cap-val")?.textContent || "";
    capData.push({ name, val });
  });

  // 获取人才库所有学生数据
  const talentCards = document.querySelectorAll(".talent-card");
  const studentRows = [];
  talentCards.forEach(card => {
    const name = card.querySelector(".talent-name")?.textContent || "";
    const matchEl = card.querySelector(".match-pct");
    const matchPct = matchEl?.textContent?.replace("%", "") || "0";

    // 从 talnet-meta 提取学号
    const meta = card.querySelector(".talent-meta")?.textContent || "";
    const sidMatch = meta.match(/学号\s*(\S+)/);
    const sid = sidMatch ? sidMatch[1] : "";

    // 提取各能力得分
    const skillSpans = card.querySelectorAll(".talent-skills span");
    const skills = {};
    skillSpans.forEach(span => {
      const text = span.textContent || "";
      const parts = text.split(/\s+/);
      if (parts.length >= 2) {
        const sName = parts[0];
        const sVal = parts[1].replace("%", "");
        skills[sName] = sVal;
      }
    });

    studentRows.push({
      name,
      sid,
      match: matchPct,
      skills
    });
  });

  // --- 生成 CSV ---
  const lines = [];

  // CSV 头部说明
  lines.push("能力档案," + className + "," + careerName + "," + new Date().toLocaleDateString("zh-CN"));
  lines.push("");

  // Sheet 1 区域：班级概况
  lines.push("【班级概况】");
  lines.push("班级,目标岗位,整体适配度");
  lines.push(`${className},${careerName},${overallMatch}`);
  lines.push("");
  lines.push("能力单元,," + capData.map(d => d.name).join(","));
  lines.push("班级平均,," + capData.map(d => d.val).join(","));
  lines.push("");

  // Sheet 2 区域：学生明细
  const skillHeaders = skillOrder.join(",");
  lines.push("【学生明细】");
  lines.push(`姓名,学号,岗位适配度,${skillHeaders}`);
  studentRows.forEach(s => {
    const vals = skillOrder.map(k => s.skills[k] || "0").join(",");
    lines.push(`${s.name},${s.sid},${s.match}%,${vals}`);
  });

  const csvContent = lines.join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `能力档案_${className}_${careerName}_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast("能力档案已导出", `共 ${studentRows.length} 名学生`);
});

// 训练管理页面 - 能力单元卡片交互
document.querySelectorAll(".cap-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".cap-card").forEach(c => c.classList.remove("active-cap"));
    card.classList.add("active-cap");
    const capName = card.querySelector("b").textContent;
    showToast("能力单元已选择", capName);
  });
});

// 训练管理页面 - 任务按钮交互
document.querySelectorAll(".task-mini:not(.locked)").forEach(button => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".task-mini").forEach(t => t.classList.remove("active-task"));
    button.classList.add("active-task");
    showToast("任务已选择", button.textContent.trim());
  });
});

function filterTasks() {
  const activeChip = document.querySelector(".filter-chip.active");
  const category = activeChip ? activeChip.dataset.filter : "全部";
  const input = document.querySelector("#task-search");
  const query = input ? input.value.trim().toLowerCase() : "";
  document.querySelectorAll(".task-card").forEach(card => {
    const categoryMatch = category === "全部" || card.dataset.category.includes(category);
    const queryMatch = !query || `${card.dataset.title} ${card.dataset.category}`.toLowerCase().includes(query);
    card.classList.toggle("hidden", !(categoryMatch && queryMatch));
  });
}

function selectStep(stepNumber) {
  state.currentStep = stepNumber;
  document.querySelectorAll(".step").forEach(step => {
    const number = Number(step.dataset.step);
    step.classList.toggle("active", number === stepNumber);
    if (number <= state.completedSteps && number !== stepNumber) step.classList.add("done");
  });
  const content = stepContent[stepNumber];
  document.querySelector("#content-step-badge").textContent = `步骤 ${String(stepNumber).padStart(2, "0")}`;
  document.querySelector("#content-step-title").textContent = content[0];
  document.querySelector("#content-step-desc").textContent = content[1];
  document.querySelector("#step-goal").textContent = content[2];
}

document.querySelector("#complete-step")?.addEventListener("click", () => {
  showToast("本步骤指导已发送", "相关小组将收到教师过程建议");
});

document.querySelector("#save-draft")?.addEventListener("click", () => {
  const status = document.querySelector("#save-status");
  if (!status) return;
  status.textContent = "正在保存…";
  setTimeout(() => {
    status.textContent = "草稿已保存于刚刚";
    showToast("草稿保存成功", "教师指导内容已同步");
  }, 500);
});

document.querySelector("#add-point")?.addEventListener("click", () => {
  const rows = document.querySelector(".data-table");
  if (!rows) return;
  const count = rows.querySelectorAll(".data-row").length;
  const row = document.createElement("div");
  row.className = "data-row";
  row.innerHTML = `<span><b>P-0${count}</b></span><span>充电站等待点</span><span>+6 mm</span><span>+4 mm</span><span><em class="pass">通过</em></span><span>•••</span>`;
  rows.appendChild(row);
  showToast("复核记录已添加", `P-0${count} · 充电站等待点`);
});

document.querySelectorAll(".quick-prompts button").forEach(button => {
  button.addEventListener("click", () => sendChat(button.textContent));
});

document.querySelector("#chat-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#chat-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  sendChat(text);
});

function sendChat(text) {
  const chat = document.querySelector("#chat");
  if (!chat) return;
  const user = document.createElement("div");
  user.className = "message user-message";
  user.innerHTML = `<div>${text}</div>`;
  chat.appendChild(user);
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => {
    const reply = document.createElement("div");
    reply.className = "message ai-message";
    const content = aiReplies[text] || "我已结合当前任务检查你的问题。建议先核对设备在线状态、点位记录和小组证据，再按教学指导书逐项跟进。需要时，我也可以帮你生成一份过程评价模板。";
    reply.innerHTML = `<span>AI</span><div>${content}</div>`;
    chat.appendChild(reply);
    chat.scrollTop = chat.scrollHeight;
  }, 450);
}

function showToast(title, detail) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.querySelector("b").textContent = title;
  toast.querySelector("small").textContent = detail;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// 学生能力画像模态框交互
function setupStudentModal() {
  const modal = document.querySelector("#student-modal");
  if (!modal) return;
  const closeBtn = document.querySelector("#modal-close");
  const studentPoints = document.querySelectorAll(".student-point");
  const studentRows = document.querySelectorAll(".student-row");

  function openModal(studentName) {
    // 更新模态框内容
    if (studentName) {
      const modalTitle = modal.querySelector(".modal-header h2");
      const modalAvatar = modal.querySelector(".modal-avatar");
      if (modalTitle) modalTitle.textContent = studentName;
      if (modalAvatar) modalAvatar.textContent = studentName.charAt(0);
    }
    modal.style.display = "flex";
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.style.display = "none";
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  studentPoints.forEach(point => {
    point.addEventListener("click", (e) => {
      const studentName = point.dataset.student;
      openModal(studentName);
    });
  });

  studentRows.forEach(row => {
    row.addEventListener("click", (e) => {
      const studentName = row.dataset.student;
      openModal(studentName);
    });
  });

  // talent-card 查看画像按钮
  document.querySelectorAll(".talent-card .view-profile-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.currentTarget.closest(".talent-card");
      const studentName = card?.dataset.student;
      openModal(studentName);
    });
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

// 散点图自适应处理 - 支持大量学生展示
function setupScatterPlotAdaptation() {
  const plotArea = document.querySelector(".plot-area");
  const studentPoints = document.querySelectorAll(".student-point");
  const pointAvatar = document.querySelector(".point-avatar");
  
  if (!plotArea || studentPoints.length === 0) return;

  const totalStudents = studentPoints.length;
  const plotWidth = plotArea.offsetWidth;
  const plotHeight = plotArea.offsetHeight;

  // 根据学生数量动态调整点大小
  function adjustPointSize() {
    const baseSize = 32;
    const maxStudents = 50;
    const scaleFactor = Math.max(0.5, 1 - (totalStudents - 15) / maxStudents);
    const adjustedSize = Math.round(baseSize * scaleFactor);
    
    document.querySelectorAll(".point-avatar").forEach(avatar => {
      avatar.style.width = `${adjustedSize}px`;
      avatar.style.height = `${adjustedSize}px`;
      avatar.style.fontSize = `${Math.max(10, Math.round(adjustedSize * 0.4))}px`;
    });
  }

  // 检测重叠并进行聚类
  function detectAndClusterOverlaps() {
    const clusters = [];
    const tolerance = 35; // 重叠检测阈值
    
    studentPoints.forEach((point, index) => {
      const rect = point.getBoundingClientRect();
      const plotRect = plotArea.getBoundingClientRect();
      const x = rect.left - plotRect.left + rect.width / 2;
      const y = rect.top - plotRect.top + rect.height / 2;
      
      let foundCluster = false;
      for (const cluster of clusters) {
        const clusterCenterX = cluster.points.reduce((sum, p) => sum + p.x, 0) / cluster.points.length;
        const clusterCenterY = cluster.points.reduce((sum, p) => sum + p.y, 0) / cluster.points.length;
        
        if (Math.abs(x - clusterCenterX) < tolerance && Math.abs(y - clusterCenterY) < tolerance) {
          cluster.points.push({ x, y, element: point, index });
          foundCluster = true;
          break;
        }
      }
      
      if (!foundCluster) {
        clusters.push({ points: [{ x, y, element: point, index }] });
      }
    });
    
    // 隐藏单点并显示聚类
    clusters.forEach(cluster => {
      if (cluster.points.length > 2) {
        // 隐藏所有组成点
        cluster.points.forEach(p => p.element.style.display = "none");
        
        // 创建聚类点
        const centerX = cluster.points.reduce((sum, p) => sum + p.x, 0) / cluster.points.length;
        const centerY = cluster.points.reduce((sum, p) => sum + p.y, 0) / cluster.points.length;
        
        const clusterPoint = document.createElement("div");
        clusterPoint.className = "student-point cluster";
        clusterPoint.style.left = `${(centerX / plotWidth) * 100}%`;
        clusterPoint.style.top = `${(centerY / plotHeight) * 100}%`;
        clusterPoint.style.width = `${40 + cluster.points.length * 4}px`;
        clusterPoint.style.height = `${40 + cluster.points.length * 4}px`;
        clusterPoint.textContent = cluster.points.length;
        
        // 存储聚类成员信息
        clusterPoint.dataset.clusterMembers = JSON.stringify(
          cluster.points.map(p => p.element.dataset.student)
        );
        
        clusterPoint.addEventListener("click", () => {
          const members = JSON.parse(clusterPoint.dataset.clusterMembers);
          showToast(`聚类信息`, `此区域有 ${members.length} 名学生: ${members.join("、")}`);
        });
        
        plotArea.appendChild(clusterPoint);
      }
    });
  }

  // 初始化自适应
  adjustPointSize();
  
  // 如果学生数量较多，启用聚类
  if (totalStudents > 25) {
    detectAndClusterOverlaps();
  }

  // 窗口大小变化时重新调整
  window.addEventListener("resize", adjustPointSize);
}

// 任务进度面板视图切换功能
function setupTaskProgressView() {
  // 确保DOM元素存在
  const taskProgressPanel = document.querySelector(".task-progress-panel");
  if (!taskProgressPanel) {
    console.warn("任务进度面板未找到");
    return;
  }

  // 维度切换（任务维度/小组维度）
  const toggleButtons = taskProgressPanel.querySelectorAll(".toggle-btn");
  const taskView = taskProgressPanel.querySelector("#task-view");
  const groupView = taskProgressPanel.querySelector("#group-view");

  if (!taskView || !groupView) {
    console.warn("视图容器未找到");
    return;
  }

  // 确保初始状态正确
  taskView.classList.remove("hidden");
  groupView.classList.add("hidden");

  toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // 更新按钮状态
      toggleButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // 切换视图
      const viewType = btn.dataset.view;
      if (viewType === "task") {
        taskView.style.display = "block";
        groupView.style.display = "none";
      } else {
        taskView.style.display = "none";
        groupView.style.display = "block";
      }
    });
  });

  // 任务标签页切换
  const taskTabs = taskProgressPanel.querySelectorAll(".task-tab");
  taskTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      taskTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      showToast("任务已切换", tab.textContent.trim());
    });
  });

  // 小组标签页切换
  const groupTabs = taskProgressPanel.querySelectorAll(".group-tab");
  groupTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      groupTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      showToast("小组已切换", tab.textContent.trim());
    });
  });
}

// 标签切换功能
function setupTabSwitch() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;
      
      // 更新标签按钮状态
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // 更新内容显示
      tabContents.forEach(content => {
        content.classList.remove("active");
        if (content.id === tabId) {
          content.classList.add("active");
        }
      });
    });
  });
}

// 训练管理视图切换功能
function setupTeacherViewTabs() {
  const viewTabs = document.querySelectorAll("#teacher-view .view-tab");
  const viewContents = document.querySelectorAll("#teacher-view .view-content");
  
  viewTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const viewId = tab.dataset.view;
      
      viewTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      viewContents.forEach(content => {
        content.classList.remove("active");
        if (content.id === viewId || content.id === viewId + "-view" || content.id === "tm-" + viewId + "-view") {
          content.classList.add("active");
        }
      });
    });
  });
}

// 能力单元展开/收起功能
function setupUnitExpand() {
  const expandButtons = document.querySelectorAll(".expand-btn");
  
  expandButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const unitCard = btn.closest(".unit-card");
      const subUnitList = unitCard.querySelector(".sub-unit-list");
      
      if (subUnitList) {
        const isExpanded = subUnitList.classList.contains("show");
        
        if (isExpanded) {
          subUnitList.classList.remove("show");
          btn.innerHTML = "▶";
        } else {
          subUnitList.classList.add("show");
          btn.innerHTML = "▼";
        }
      }
    });
  });
}

// 子单元点击跳转至任务管理视图
function setupSubUnitJump() {
  const viewTaskBtns = document.querySelectorAll(".view-tasks-btn");
  
  viewTaskBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const subUnitCard = btn.closest(".sub-unit-card");
      const subUnitName = subUnitCard.querySelector(".sub-unit-info b").textContent;
      
      const taskTab = document.querySelector(".view-tab[data-view='tasks']");
      if (taskTab) {
        taskTab.click();
      }
      
      showToast("已跳转", `查看「${subUnitName}」的实训任务`);
    });
  });
}

// 子单元任务列表展开/收起功能
function setupSubUnitTasksToggle() {
  const toggleBtns = document.querySelectorAll(".toggle-tasks-btn");
  
  toggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const subUnitCard = btn.closest(".sub-unit-card");
      const tasksList = subUnitCard.querySelector(".sub-unit-tasks");
      
      if (tasksList) {
        const isExpanded = tasksList.classList.contains("show");
        
        if (isExpanded) {
          tasksList.classList.remove("show");
          btn.innerHTML = "▶";
        } else {
          tasksList.classList.add("show");
          btn.innerHTML = "▼";
        }
      }
    });
  });
}

// 层级联动筛选功能
function setupTaskFilterCascade() {
  const unitSelect = document.querySelector("#filter-unit");
  const subUnitSelect = document.querySelector("#filter-sub-unit");
  
  // 模拟能力单元与子单元的关联数据
  const unitSubUnitMap = {
    "全部": ["全部", "布局规划与仿真", "实施准备与计划", "设施与系统部署", "设备安装与调试", "机器人基础操作", "设备巡检与维护", "数据分析与优化"],
    "规划设计": ["全部", "布局规划与仿真"],
    "场地部署": ["全部", "实施准备与计划", "设施与系统部署"],
    "设备装调": ["全部", "设备安装与调试"],
    "机器人训练": ["全部", "机器人基础操作"],
    "设备维护": ["全部", "设备巡检与维护"],
    "运作分析": ["全部", "数据分析与优化"]
  };
  
  if (unitSelect && subUnitSelect) {
    unitSelect.addEventListener("change", () => {
      const selectedUnit = unitSelect.value;
      const subUnits = unitSubUnitMap[selectedUnit] || ["全部"];
      
      // 更新子单元下拉选项
      subUnitSelect.innerHTML = subUnits.map(sub => 
        `<option value="${sub}">${sub}</option>`
      ).join("");
      
      showToast("筛选已更新", `已选择「${selectedUnit}」`);
    });
  }
}

// 班级切换功能
function setupClassSwitcher() {
  const classChips = document.querySelectorAll(".class-chip");
  const classSelects = document.querySelectorAll(".class-select");

  // 班级名称 → 显示名称映射
  const classDisplayMap = {
    "全学院": "全学院",
    "物流工程2301班": "物流工程 2301 班",
    "物流工程2302班": "物流工程 2302 班",
    "物流工程2303班": "物流工程 2303 班",
    "智慧物流2301班": "智慧物流 2301 班"
  };

  // 班级模拟数据
  const classDataMap = {
    "全学院": { avg: "78%", excellent: "22", improve: "18", total: "116" },
    "物流工程2301班": { avg: "78%", excellent: "6", improve: "4", total: "32" },
    "物流工程2302班": { avg: "74%", excellent: "4", improve: "6", total: "28" },
    "物流工程2303班": { avg: "81%", excellent: "7", improve: "3", total: "30" },
    "智慧物流2301班": { avg: "76%", excellent: "5", improve: "5", total: "26" }
  };

  // 学院级仪表盘数据
  const collegeDashData = {
    aiInsight: '本周 <strong>全学院（4 个班）</strong> 整体表现良好，<strong>物流工程 2301 班</strong> 等 <strong>2</strong> 个班级进步显著（<strong>+12%</strong>）。但 <strong>"设备维护"</strong> 模块通过率在所有班级均低于 <strong>50%</strong>，建议重点关注。已有 <strong>8</strong> 名学生触发 <strong>"学习停滞"</strong> 预警。',
    m1: { label: "本学期训练任务", change: "较上周 <em>+16</em>", value: "96", unit: "项" },
    m2: { value: "76", bar: "76%", detail: "已完成 724 人次" },
    m3: { value: "1258", status: "<i></i>112人正在学习" },
    m4: { value: "23", change: "较上周 <em>+8</em>" },
    capTitle: "学院工程能力热区",
    capHtml: '...',
    cdpTitle: "学院人岗匹配度",
    cdpRingVal: "78%",
    cdpListHtml: '<div class="cdp-item active"><span class="cdp-dot" style="background:#0d9488"></span><span class="cdp-name">智慧物流设备工程师</span><span class="cdp-bar"><i style="width:78%; background:var(--accent-blue)"></i></span><span class="cdp-val">78%</span></div><div class="cdp-item"><span class="cdp-dot" style="background:#ff9f43"></span><span class="cdp-name">物流机器人装调工程师</span><span class="cdp-bar"><i style="width:65%; background:var(--accent-amber)"></i></span><span class="cdp-val">65%</span></div><div class="cdp-item"><span class="cdp-dot" style="background:#0d9488"></span><span class="cdp-name">智慧仓规划助理工程师</span><span class="cdp-bar"><i style="width:70%; background:var(--accent-blue)"></i></span><span class="cdp-val">70%</span></div>',
    cdpBest: "智慧物流设备工程师",
    cdpGap: "8 项",
    cdpCount: "116 人",
    activityTitle: "学院最近动态",
    activityHtml: '<div class="activity"><span class="activity-icon upload">↑</span><div><b>物流工程2301班提交了5份报告</b><small>AGV 入库作业场景部署与调试</small></div><time>今天</time></div><div class="activity"><span class="activity-icon score">AI</span><div><b>24份报告待批阅</b><small>共4个班级有待评价任务</small></div><time>今天</time></div><div class="activity"><span class="activity-icon team">组</span><div><b>智慧物流2301班2个小组未达标</b><small>设备维护模块需要加强</small></div><time>今天</time></div>',
    taskTitle: "当前热门任务",
    taskLabel: "学院最多班级进行中",
    taskName: "智慧仓业务需求分析",
    taskHours: "4 学时",
    taskCount: "96 人参与",
    taskProgress: "62%"
  };

  const classDashData = {
    aiInsight: '本周 <strong>物流工程 2301 班</strong> 整体表现良好，<strong>张春鹏</strong> 等 <strong>3</strong> 名同学进步显著（<strong>+15%</strong>）。但 <strong>"设备维护"</strong> 模块全班通过率低于预期，建议关注。已有 <strong>2</strong> 名学生触发 <strong>"学习停滞"</strong> 预警，请及时介入。',
    m1: { label: "本学期训练任务", change: "较上周 <em>+4</em>", value: "24", unit: "项" },
    m2: { value: "78", bar: "78%", detail: "已完成 186 人次" },
    m3: { value: "326", status: "<i></i>28人正在学习" },
    m4: { value: "6", change: "较上周 <em>+2</em>" },
    capTitle: "班级工程能力热区",
    cdpTitle: "班级人岗匹配度",
    cdpRingVal: "82%",
    cdpListHtml: '<div class="cdp-item active"><span class="cdp-dot" style="background:#0d9488"></span><span class="cdp-name">智慧物流设备工程师</span><span class="cdp-bar"><i style="width:82%; background:var(--accent-blue)"></i></span><span class="cdp-val">82%</span></div><div class="cdp-item"><span class="cdp-dot" style="background:#ff9f43"></span><span class="cdp-name">物流机器人装调工程师</span><span class="cdp-bar"><i style="width:68%; background:var(--accent-amber)"></i></span><span class="cdp-val">68%</span></div><div class="cdp-item"><span class="cdp-dot" style="background:#0d9488"></span><span class="cdp-name">智慧仓规划助理工程师</span><span class="cdp-bar"><i style="width:74%; background:var(--accent-blue)"></i></span><span class="cdp-val">74%</span></div>',
    cdpBest: "智慧物流设备工程师",
    cdpGap: "3 项",
    cdpCount: "26 人",
    activityTitle: "最近教学动态",
    activityHtml: '<div class="activity"><span class="activity-icon upload">↑</span><div><b>领航小组 张春鹏提交了报告</b><small>AGV 入库作业场景部署与调试</small></div><time>12 分钟前</time></div><div class="activity"><span class="activity-icon score">AI</span><div><b>有5份报告待批阅</b><small>请及时查看并给出评价</small></div><time>今天</time></div><div class="activity"><span class="activity-icon team">组</span><div><b>启航小组一周未上传报告</b><small>建议发送过程提醒</small></div><time>7天前</time></div>',
    taskTitle: "当前进行任务",
    taskLabel: "智能物流设备实施工程师",
    taskName: "AGV 入库作业场景部署与调试",
    taskHours: "4 学时",
    taskCount: "32 人参与",
    taskProgress: "57%"
  };

  const profileClassSelect = document.querySelector("#profile-class-select");
  const profileClassName = document.querySelector("#profile-class-name");

  function syncAll(className) {
    classChips.forEach(chip => {
      chip.classList.toggle("active", chip.dataset.class === className);
    });
    classSelects.forEach(select => {
      select.value = className;
    });
    if (profileClassSelect) profileClassSelect.value = className;

    // 更新能力画像摘要数据
    const data = classDataMap[className] || classDataMap["物流工程2301班"];
    if (profileClassName) profileClassName.textContent = classDisplayMap[className] || className;
    const summaryCards = document.querySelectorAll(".profile-summary .summary-card");
    if (summaryCards.length >= 4) {
      const avgEl = summaryCards[0].querySelector("b");
      const excellentEl = summaryCards[1].querySelector("b");
      const improveEl = summaryCards[2].querySelector("b");
      const totalEl = summaryCards[3].querySelector("b");
      if (avgEl) avgEl.textContent = data.avg;
      if (excellentEl) excellentEl.textContent = data.excellent;
      if (improveEl) improveEl.textContent = data.improve;
      if (totalEl) totalEl.textContent = data.total;
    }
  }

  classChips.forEach(chip => {
    chip.addEventListener("click", () => {
      const className = chip.dataset.class;
      syncAll(className);
      const displayName = chip.textContent.trim();
      showToast("班级已切换", `当前查看：${displayName}`);
    });
  });

  classSelects.forEach(select => {
    select.addEventListener("change", () => {
      const className = select.value;
      syncAll(className);
      const displayName = classDisplayMap[className] || className;
      showToast("班级已切换", `当前查看：${displayName}`);
    });
  });

  // 仪表盘 DOM 更新工具函数
  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }
  function setHtml(id, val) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = val;
  }
  function setStyle(id, prop, val) {
    var el = document.getElementById(id);
    if (el) el.style[prop] = val;
  }

  // 训练中心首页的班级下拉
  const dashClassSelect = document.querySelector("#dash-class-select");
  dashClassSelect?.addEventListener("change", () => {
    const className = dashClassSelect.value;
    syncAll(className);
    const displayName = classDisplayMap[className] || className;

    // 根据选择更新训练中心仪表盘数据
    var data = className === "全学院" ? collegeDashData : classDashData;
    var aiText = document.getElementById("ai-insight-text");
    if (aiText) aiText.innerHTML = data.aiInsight;

    setText("metric1-label", data.m1.label);
    setHtml("metric1-change", data.m1.change);
    setText("metric1-value", data.m1.value);
    setText("metric1-unit", data.m1.unit);
    setText("metric2-value", data.m2.value);
    setStyle("metric2-bar", "width", data.m2.bar);
    setText("metric2-detail", data.m2.detail);
    setText("metric3-value", data.m3.value);
    setHtml("metric3-status", data.m3.status);
    setText("metric4-value", data.m4.value);
    setHtml("metric4-change", data.m4.change);

    setText("dash-cap-title", data.capTitle);
    setText("dash-cdp-title", data.cdpTitle);
    setText("cdp-ring-val", data.cdpRingVal);
    var cdpList = document.getElementById("cdp-list");
    if (cdpList) cdpList.innerHTML = data.cdpListHtml;
    setText("cdp-best", data.cdpBest);
    setText("cdp-gap", data.cdpGap);
    setText("cdp-count", data.cdpCount);

    setText("dash-activity-title", data.activityTitle);
    var actList = document.getElementById("dash-activity-list");
    if (actList) actList.innerHTML = data.activityHtml;

    setText("dash-task-title", data.taskTitle);
    setText("dash-task-cover-label", data.taskLabel);
    setText("dash-task-name", data.taskName);
    setText("dash-task-hours", data.taskHours);
    setText("dash-task-count", data.taskCount);
    setStyle("dashboard-progress", "width", data.taskProgress);

    showToast("班级已切换", "当前查看：" + displayName);
  });

  // 能力画像班级筛选
  profileClassSelect?.addEventListener("change", () => {
    const className = profileClassSelect.value;
    syncAll(className);
    const displayName = profileClassSelect.options[profileClassSelect.selectedIndex].text.trim();
    showToast("班级已切换", `当前查看：${displayName}`);
  });

  // 岗位筛选
  document.querySelector("#profile-career-select")?.addEventListener("change", (e) => {
    showToast("岗位已切换", e.target.options[e.target.selectedIndex]?.text || "");
  });
}

// ====== 训练中心 — 对标岗位切换 ======
function setupBenchmarkCards() {
  const cards = document.querySelectorAll(".benchmark-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      const name = card.querySelector(".benchmark-name")?.textContent;
      showToast("岗位已切换", name || "");
    });
  });
}

// ====== 学员管理模块 ======
function setupStudentManagement() {
  const classList = document.querySelector("#class-list");
  if (!classList) return;

  // --- 班级展开/收起 ---
  classList.addEventListener("click", (e) => {
    const expandBtn = e.target.closest(".class-expand-btn");
    const classItem = e.target.closest(".class-item");

    if (classItem && !e.target.closest(".class-item-delete") && !e.target.closest(".class-expand-btn")) {
      // 点击班级行：选中班级 + 展开分组 + 选中"全部学员"
      const classBlock = classItem.closest(".class-block");
      if (!classBlock) return;

      // 取消其他班级选中
      classList.querySelectorAll(".class-item").forEach(ci => ci.classList.remove("active"));
      classList.querySelectorAll(".group-item").forEach(gi => gi.classList.remove("active"));
      classItem.classList.add("active");

      // 展开分组面板
      const groupPanel = classBlock.querySelector(".group-panel");
      const expandArrow = classItem.querySelector(".class-expand-btn");
      if (groupPanel) groupPanel.classList.add("show");
      if (expandArrow) expandArrow.textContent = "▼";

      // 自动选中"全部学员"
      const allGroup = classBlock.querySelector('.group-item[data-group="all"]');
      if (allGroup) allGroup.classList.add("active");

      // 更新学员数量
      const count = classItem.querySelector(".class-item-count")?.textContent;
      const countLabel = document.querySelector("#student-count");
      if (countLabel && count) countLabel.textContent = "共 " + count;
      const className = classItem.querySelector(".class-item-name")?.textContent;
      showToast("班级已切换", className || "");
      return;
    }

    if (expandBtn && classItem) {
      // 点击展开箭头：切换分组面板
      const classBlock = classItem.closest(".class-block");
      if (!classBlock) return;
      const groupPanel = classBlock.querySelector(".group-panel");
      if (!groupPanel) return;
      const isExpanded = groupPanel.classList.contains("show");
      groupPanel.classList.toggle("show", !isExpanded);
      expandBtn.textContent = isExpanded ? "▶" : "▼";
    }
  });

  // --- 删除班级 ---
  classList.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".class-item-delete");
    if (!deleteBtn) return;
    e.stopPropagation();
    const classBlock = deleteBtn.closest(".class-block");
    const classItem = classBlock?.querySelector(".class-item");
    const className = classItem?.querySelector(".class-item-name")?.textContent;
    const isActive = classItem?.classList.contains("active");
    const totalItems = classList.querySelectorAll(".class-block").length;

    if (totalItems <= 1) {
      showToast("无法删除", "至少保留一个班级");
      return;
    }

    if (confirm(`确定删除班级「${className}」吗？该操作不可恢复。`)) {
      classBlock.remove();
      if (isActive) {
        const first = classList.querySelector(".class-block .class-item");
        if (first) {
          first.classList.add("active");
          const firstPanel = first.closest(".class-block")?.querySelector(".group-panel");
          const firstArrow = first.querySelector(".class-expand-btn");
          if (firstPanel) firstPanel.classList.add("show");
          if (firstArrow) firstArrow.textContent = "▼";
          const allGroup = first.closest(".class-block")?.querySelector('.group-item[data-group="all"]');
          if (allGroup) allGroup.classList.add("active");
        }
      }
      showToast("班级已删除", className || "");
    }
  });

  // --- 分组选中 ---
  classList.addEventListener("click", (e) => {
    const groupItem = e.target.closest(".group-item");
    if (!groupItem || e.target.closest(".group-delete-btn")) return;
    // 取消同班级内其他分组选中
    const groupPanel = groupItem.closest(".group-panel");
    groupPanel?.querySelectorAll(".group-item").forEach(gi => gi.classList.remove("active"));
    groupItem.classList.add("active");

    const groupName = groupItem.querySelector(".group-name")?.textContent;
    const groupCount = groupItem.querySelector(".group-count")?.textContent;
    const countLabel = document.querySelector("#student-count");
    if (countLabel && groupCount) countLabel.textContent = "共 " + groupCount + " 名学员";
    showToast("分组已切换", groupName || "");
  });

  // --- 删除分组 ---
  classList.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".group-delete-btn");
    if (!deleteBtn) return;
    e.stopPropagation();
    const groupItem = deleteBtn.closest(".group-item");
    const groupName = groupItem?.querySelector(".group-name")?.textContent;
    const groupPanel = groupItem?.closest(".group-panel");
    const remainingGroups = groupPanel?.querySelectorAll(".group-item:not([data-group='all'])") || [];

    if (confirm(`确定删除分组「${groupName}」吗？组内学员将移至未分组。`)) {
      groupItem.remove();
      showToast("分组已删除", groupName || "");
    }
  });

  // --- 新增分组 ---
  classList.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".add-group-btn");
    if (!addBtn) return;
    e.stopPropagation();
    const classId = addBtn.dataset.class;
    const groupPanel = addBtn.closest(".group-panel");
    if (!groupPanel) return;

    // 计算新分组序号
    const existingGroups = groupPanel.querySelectorAll(".group-item:not([data-group='all'])");
    const newNum = existingGroups.length + 1;
    const newGroupId = classId + "-group-" + Date.now();

    const newGroup = document.createElement("div");
    newGroup.className = "group-item";
    newGroup.dataset.group = newGroupId;
    newGroup.dataset.class = classId;
    newGroup.innerHTML = `
      <span class="group-dot"></span>
      <span class="group-name">第${numberToChinese(newNum)}组</span>
      <span class="group-count">0</span>
      <button class="group-delete-btn" title="删除分组">✕</button>
    `;
    groupPanel.appendChild(newGroup);
    showToast("分组已创建", `第${numberToChinese(newNum)}组`);
  });

  function numberToChinese(num) {
    const map = ["零","一","二","三","四","五","六","七","八","九","十",
      "十一","十二","十三","十四","十五","十六","十七","十八","十九","二十"];
    return map[num] || num;
  }

  // --- 新增班级弹窗 ---
  const addClassBtn = document.querySelector("#add-class-btn");
  const addClassModal = document.querySelector("#add-class-modal");
  const closeAddClass = document.querySelector("#close-add-class");
  const cancelAddClass = document.querySelector("#cancel-add-class");
  const confirmAddClass = document.querySelector("#confirm-add-class");
  const classNameInput = document.querySelector("#class-name-input");
  const classDescInput = document.querySelector("#class-desc-input");

  function openAddClassModal() {
    addClassModal.style.display = "flex";
    classNameInput.value = "";
    classDescInput.value = "";
    classNameInput.focus();
  }

  function closeAddClassModal() {
    addClassModal.style.display = "none";
  }

  addClassBtn?.addEventListener("click", openAddClassModal);
  closeAddClass?.addEventListener("click", closeAddClassModal);
  cancelAddClass?.addEventListener("click", closeAddClassModal);
  addClassModal?.addEventListener("click", (e) => {
    if (e.target === addClassModal) closeAddClassModal();
  });

  confirmAddClass?.addEventListener("click", () => {
    const name = classNameInput.value.trim();
    if (!name) {
      showToast("请输入班级名称", "班级名称不能为空");
      return;
    }
    const classId = "class-" + Date.now();
    const newBlock = document.createElement("div");
    newBlock.className = "class-block";
    newBlock.dataset.class = classId;
    newBlock.innerHTML = `
      <div class="class-item" data-class="${classId}">
        <span class="class-expand-btn">▶</span>
        <span class="class-icon">🏫</span>
        <div class="class-item-info">
          <span class="class-item-name">${name}</span>
          <span class="class-item-count">0 人</span>
        </div>
        <button class="class-item-delete" title="删除班级">✕</button>
      </div>
      <div class="group-panel">
        <div class="group-panel-header">
          <span>分组</span>
          <button class="add-group-btn" data-class="${classId}" title="新增分组">＋</button>
        </div>
        <div class="group-item" data-group="all" data-class="${classId}">
          <span class="group-dot all-dot"></span>
          <span class="group-name">全部学员</span>
          <span class="group-count">0</span>
        </div>
      </div>
    `;
    classList.appendChild(newBlock);
    closeAddClassModal();
    showToast("班级已创建", name);
  });

  // --- 学员表格交互 ---
  const selectAll = document.querySelector("#select-all-students");
  const studentTbody = document.querySelector("#student-tbody");

  // 全选/取消全选
  selectAll?.addEventListener("change", () => {
    const checked = selectAll.checked;
    studentTbody?.querySelectorAll(".student-check").forEach(cb => { cb.checked = checked; });
    updateMoveCount();
  });

  // 单个复选框变化
  studentTbody?.addEventListener("change", (e) => {
    if (e.target.classList.contains("student-check")) {
      updateMoveCount();
    }
  });

  function updateMoveCount() {
    const checked = studentTbody?.querySelectorAll(".student-check:checked") || [];
    const countEl = document.querySelector("#move-selected-count");
    if (countEl) countEl.textContent = checked.length;
  }

  // 学员操作按钮（取消组长、移除课堂、编辑）
  studentTbody?.addEventListener("click", (e) => {
    const actionBtn = e.target.closest(".action-link");
    if (!actionBtn || actionBtn.disabled) return;
    const action = actionBtn.dataset.action;
    const row = actionBtn.closest("tr");
    const nameCell = row?.querySelector(".cell-name");
    const studentName = nameCell?.textContent?.trim() || "";

    if (action === "cancel-leader") {
      if (confirm(`确定取消「${studentName}」的组长身份吗？`)) {
        const roleBadge = row.querySelector(".role-badge");
        const nameTag = row.querySelector(".student-name-tag");
        if (roleBadge) {
          roleBadge.className = "role-badge member";
          roleBadge.textContent = "组员";
        }
        if (nameTag) nameTag.classList.remove("leader");
        actionBtn.disabled = true;
        showToast("已取消组长", studentName);
      }
    }

    if (action === "remove") {
      if (confirm(`确定将「${studentName}」移出课堂吗？`)) {
        row.style.opacity = "0";
        setTimeout(() => {
          row.remove();
          updateStudentCount();
        }, 200);
        showToast("已移出课堂", studentName);
      }
    }

    if (action === "edit") {
      openEditStudentModal(row, studentName);
    }

    if (action === "move-group") {
      // 弹出移动分组选择
      const groupCell = row.querySelector("td:nth-child(6) .group-badge");
      const currentGroup = groupCell?.textContent || "全体";
      const moveGroupName = prompt(`将「${studentName}」移动至哪个分组？\n可输入：第一组、第二组、第三组、全体（不区分大小写）`, currentGroup);
      if (!moveGroupName) return;
      const groupCellTd = row.querySelector("td:nth-child(6)");
      if (groupCellTd) {
        const normalized = moveGroupName.trim();
        if (normalized === "全体") {
          groupCellTd.innerHTML = `<span class="group-badge">全体</span>`;
        } else {
          groupCellTd.innerHTML = `<span class="group-badge">${normalized}</span>`;
        }
        showToast("分组已变更", `${studentName} → ${normalized}`);
      }
    }
  });

  function updateStudentCount() {
    const rows = studentTbody?.querySelectorAll("tr") || [];
    const countLabel = document.querySelector("#student-count");
    if (countLabel) countLabel.textContent = "共 " + rows.length + " 名学员";
  }

  // --- 搜索功能 ---
  const searchInput = document.querySelector("#student-search");
  searchInput?.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    studentTbody?.querySelectorAll("tr").forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? "" : "none";
    });
  });

  // --- 编辑学员弹窗 ---
  const editModal = document.querySelector("#edit-student-modal");
  const closeEditStudent = document.querySelector("#close-edit-student");
  const cancelEditStudent = document.querySelector("#cancel-edit-student");
  const confirmEditStudent = document.querySelector("#confirm-edit-student");
  let editingRow = null;

  function openEditStudentModal(row, name) {
    editingRow = row;
    const cells = row.querySelectorAll("td");
    document.querySelector("#edit-name-input").value = cells[1]?.textContent?.trim() || "";
    document.querySelector("#edit-account-input").value = cells[2]?.textContent?.trim() || "";
    document.querySelector("#edit-sid-input").value = cells[3]?.textContent?.trim() || "";
    const roleBadge = row.querySelector(".role-badge");
    const isLeader = roleBadge?.classList.contains("leader");
    document.querySelector("#edit-role-select").value = isLeader ? "leader" : "member";
    editModal.style.display = "flex";
  }

  function closeEditStudentModal() {
    editModal.style.display = "none";
    editingRow = null;
  }

  closeEditStudent?.addEventListener("click", closeEditStudentModal);
  cancelEditStudent?.addEventListener("click", closeEditStudentModal);
  editModal?.addEventListener("click", (e) => {
    if (e.target === editModal) closeEditStudentModal();
  });

  confirmEditStudent?.addEventListener("click", () => {
    if (!editingRow) return;
    const newName = document.querySelector("#edit-name-input").value.trim();
    const newAccount = document.querySelector("#edit-account-input").value.trim();
    const newSid = document.querySelector("#edit-sid-input").value.trim();
    const newRole = document.querySelector("#edit-role-select").value;

    if (!newName) {
      showToast("请输入姓名", "姓名不能为空");
      return;
    }

    const cells = editingRow.querySelectorAll("td");
    // 更新姓名和头像
    const nameTag = editingRow.querySelector(".student-name-tag");
    if (nameTag) nameTag.textContent = newName.charAt(0);
    const nameCell = cells[1];
    if (nameCell) {
      const tagHtml = nameTag.outerHTML;
      nameCell.innerHTML = tagHtml + newName;
    }
    // 更新账号
    if (cells[2]) cells[2].textContent = newAccount;
    // 更新学号
    if (cells[3]) cells[3].textContent = newSid;
    // 更新身份
    const roleBadge = editingRow.querySelector(".role-badge");
    const cancelLeaderBtn = editingRow.querySelector("[data-action='cancel-leader']");
    if (roleBadge) {
      if (newRole === "leader") {
        roleBadge.className = "role-badge leader";
        roleBadge.textContent = "组长";
        nameTag?.classList.add("leader");
        if (cancelLeaderBtn) cancelLeaderBtn.disabled = false;
      } else {
        roleBadge.className = "role-badge member";
        roleBadge.textContent = "组员";
        nameTag?.classList.remove("leader");
        if (cancelLeaderBtn) cancelLeaderBtn.disabled = true;
      }
    }

    closeEditStudentModal();
    showToast("信息已更新", newName);
  });

  // --- 批量移动弹窗 ---
  const batchMoveBtn = document.querySelector("#batch-move-btn");
  const batchMoveModal = document.querySelector("#batch-move-modal");
  const closeBatchMove = document.querySelector("#close-batch-move");
  const cancelBatchMove = document.querySelector("#cancel-batch-move");
  const confirmBatchMove = document.querySelector("#confirm-batch-move");

  // 加载班级下的分组到目标分组下拉
  function loadMoveGroups(classVal) {
    const groupSelect = document.querySelector("#move-target-group");
    if (!groupSelect) return;
    groupSelect.innerHTML = "";
    // 找到对应班级的 group-panel 下的分组
    const classBlock = document.querySelector(`.class-block[data-class="${classVal}"]`);
    if (!classBlock) {
      groupSelect.innerHTML = '<option value="all">全部学员</option>';
      return;
    }
    const groupPanel = classBlock.querySelector(".group-panel");
    if (!groupPanel) {
      groupSelect.innerHTML = '<option value="all">全部学员</option>';
      return;
    }
    const groupItems = groupPanel.querySelectorAll(".group-item");
    groupItems.forEach(gi => {
      const gVal = gi.dataset.group;
      const gName = gi.querySelector(".group-name")?.textContent || gVal;
      const gCount = gi.querySelector(".group-count")?.textContent || "";
      const opt = document.createElement("option");
      opt.value = gVal;
      opt.textContent = `${gName}（${gCount}人）`;
      groupSelect.appendChild(opt);
    });
  }

  batchMoveBtn?.addEventListener("click", () => {
    const checked = studentTbody?.querySelectorAll(".student-check:checked") || [];
    if (checked.length === 0) {
      showToast("请先选择学员", "勾选需要移动的学员后再操作");
      return;
    }
    document.querySelector("#move-selected-count").textContent = checked.length;
    // 弹窗打开时，默认加载当前选中班级的分组
    const activeClass = document.querySelector(".class-item.active");
    const classVal = activeClass?.dataset.class || "class-1";
    document.querySelector("#move-target-class").value = classVal;
    loadMoveGroups(classVal);
    batchMoveModal.style.display = "flex";
  });

  // 班级切换时联动加载分组
  document.querySelector("#move-target-class")?.addEventListener("change", (e) => {
    loadMoveGroups(e.target.value);
  });

  function closeBatchMoveModal() {
    batchMoveModal.style.display = "none";
  }

  closeBatchMove?.addEventListener("click", closeBatchMoveModal);
  cancelBatchMove?.addEventListener("click", closeBatchMoveModal);
  batchMoveModal?.addEventListener("click", (e) => {
    if (e.target === batchMoveModal) closeBatchMoveModal();
  });

  confirmBatchMove?.addEventListener("click", () => {
    const checked = studentTbody?.querySelectorAll(".student-check:checked") || [];
    const targetClass = document.querySelector("#move-target-class");
    const targetGroup = document.querySelector("#move-target-group");
    const className = targetClass?.options[targetClass.selectedIndex]?.text || "目标班级";
    const groupName = targetGroup?.options[targetGroup.selectedIndex]?.textContent || "全部学员";
    const groupVal = targetGroup?.value || "";
    const count = checked.length;
    checked.forEach(cb => {
      const row = cb.closest("tr");
      // 更新所在分组列
      const groupCell = row.querySelector("td:nth-child(6)");
      if (groupCell) {
        if (groupVal && groupVal !== "all") {
          groupCell.innerHTML = `<span class="group-badge">${groupName.replace(/（.*）/, "")}</span>`;
        } else {
          groupCell.innerHTML = `<span class="group-badge">全体</span>`;
        }
      }
      row.style.opacity = "0";
      setTimeout(() => row.remove(), 200);
    });
    setTimeout(updateStudentCount, 250);
    closeBatchMoveModal();
    selectAll.checked = false;
    showToast("批量移动完成", `${count} 名学员已移至「${className} · ${groupName.replace(/（.*）/, "")}」`);
  });

  // --- 导入下拉菜单 ---
  const importDropdown = document.querySelector("#import-dropdown");
  const importTrigger = document.querySelector("#import-students-btn");
  const importMenu = document.querySelector("#import-menu");

  // 点击触发器切换下拉
  importTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    importDropdown.classList.toggle("open");
  });

  // 点击菜单项
  importMenu?.addEventListener("click", (e) => {
    const item = e.target.closest(".dropdown-item");
    if (!item) return;
    const action = item.dataset.action;
    importDropdown.classList.remove("open");

    if (action === "batch-import") {
      showToast("批量导入", "请选择 Excel 文件批量导入学员（功能待接入）");
    } else if (action === "task-import") {
      showToast("其他任务导入", "可从其他已发布任务导入学员名单（功能待接入）");
    }
  });

  // 点击外部关闭下拉
  document.addEventListener("click", () => {
    importDropdown?.classList.remove("open");
  });

  // --- 导出操作 ---
  document.querySelector("#export-students-btn")?.addEventListener("click", () => {
    showToast("学员导出", "正在导出当前班级学员数据（功能待接入）");
  });

  document.querySelector("#batch-export-btn")?.addEventListener("click", () => {
    const checked = studentTbody?.querySelectorAll(".student-check:checked") || [];
    if (checked.length === 0) {
      showToast("请先选择学员", "勾选需要导出的学员后再操作");
      return;
    }
    showToast("批量导出", `正在导出 ${checked.length} 名学员数据（功能待接入）`);
  });

  // --- ESC 关闭所有弹窗 ---
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAddClassModal();
      closeEditStudentModal();
      closeBatchMoveModal();
    }
  });
}

// ====== 任务卡片更多操作 ======
function setupTaskMoreMenu() {
  // 点击更多按钮切换下拉
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".task-more-btn, .task-op-more");
    if (btn) {
      e.stopPropagation();
      const wrapper = btn.closest(".task-more-wrapper");
      // 关闭其他下拉
      document.querySelectorAll(".task-more-wrapper.open").forEach(w => {
        if (w !== wrapper) w.classList.remove("open");
      });
      wrapper?.classList.toggle("open");
      return;
    }
    // 点击外部关闭所有
    document.querySelectorAll(".task-more-wrapper.open").forEach(w => w.classList.remove("open"));
  });

  // 点击菜单项
  document.addEventListener("click", (e) => {
    const item = e.target.closest(".task-more-item");
    if (!item) return;
    const wrapper = item.closest(".task-more-wrapper");
    wrapper?.classList.remove("open");
    const action = item.dataset.action;
    const card = item.closest(".task-card");
    const title = card?.querySelector(".task-title-row h3")?.textContent || "当前任务";

    if (action === "edit-task") {
      showToast("任务编辑", `正在编辑「${title}」`);
    } else if (action === "delete-task") {
      if (confirm(`确定删除任务「${title}」吗？`)) {
        card?.remove();
        showToast("任务已删除", title);
      }
    }
  });
}

// 页面加载完成后初始化
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    setupStudentModal();
    setupScatterPlotAdaptation();
    setupTaskProgressView();
    setupTabSwitch();
    setupTeacherViewTabs();
    setupUnitExpand();
    setupSubUnitJump();
    setupSubUnitTasksToggle();
    setupTaskFilterCascade();
    setupClassSwitcher();
    setupBenchmarkCards();
    setupTaskMoreMenu();
    setupStudentManagement();
    setupAIDiagnose();
    setupAIInsightClose();
  });
} else {
  setupStudentModal();
  setupScatterPlotAdaptation();
  setupTaskProgressView();
  setupTabSwitch();
  setupTeacherViewTabs();
  setupUnitExpand();
  setupSubUnitJump();
  setupSubUnitTasksToggle();
  setupTaskFilterCascade();
  setupClassSwitcher();
  setupBenchmarkCards();
  setupTaskMoreMenu();
  setupStudentManagement();
  setupAIDiagnose();
  setupAIInsightClose();
}

// ====== AI 诊断弹窗 ======
function setupAIDiagnose() {
  const diagnoseBtn = document.querySelector(".ai-diagnose-btn");
  const overlay = document.querySelector("#aiDiagnoseOverlay");
  const closeBtn = document.querySelector("#aiDiagnoseClose");
  const assignBtn = document.querySelector("#aiAssignTask");

  if (!diagnoseBtn || !overlay) return;

  diagnoseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    overlay.classList.add("open");
  });

  function closeDiagnose() {
    overlay.classList.remove("open");
  }

  closeBtn?.addEventListener("click", closeDiagnose);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeDiagnose();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDiagnose();
  });

  assignBtn?.addEventListener("click", () => {
    closeDiagnose();
    showToast("任务已布置", "已为未达标学生推送《传感器基础排查》专项微课 + 2 次虚拟仿真练习");
  });
}

// ====== AI 学情洞察关闭 ======
function setupAIInsightClose() {
  const closeBtn = document.querySelector(".ai-insight-close");
  const card = document.querySelector(".ai-insight-card");
  if (!closeBtn || !card) return;
  closeBtn.addEventListener("click", () => {
    card.style.display = "none";
  });
}

// ====== AI 悬浮助手（右侧抽屉式，与 windy_learning_analysis 一致） ======
(function() {
  const toggleBtn = document.getElementById("aiToggle");
  const panel = document.getElementById("aiPanel");
  const closeBtn = document.getElementById("aiPanelClose");
  const chatWindow = document.getElementById("chatWindow");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");

  if (!toggleBtn || !panel) return;

  function openPanel() {
    panel.classList.add("open");
    toggleBtn.classList.add("hidden");
    // 滚动到底部
    setTimeout(() => { chatWindow.scrollTop = chatWindow.scrollHeight; }, 350);
  }

  function closePanel() {
    panel.classList.remove("open");
    toggleBtn.classList.remove("hidden");
    input?.focus();
  }

  toggleBtn.addEventListener("click", openPanel);
  closeBtn?.addEventListener("click", closePanel);

  // 点击面板外部关闭
  document.addEventListener("click", (e) => {
    if (panel.classList.contains("open") &&
        !panel.contains(e.target) &&
        e.target !== toggleBtn &&
        !toggleBtn.contains(e.target)) {
      closePanel();
    }
  });

  // 添加消息到聊天区
  function appendMessage(role, content) {
    const div = document.createElement("div");
    div.className = `message ${role}`;
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = content;
    div.appendChild(bubble);
    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    div.appendChild(time);
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  // 发送消息
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    appendMessage("user", text.replace(/</g, "&lt;"));
    input.value = "";

    // 模拟 AI 回复
    const replies = [
      '已为您分析班级数据，物流工程 2301 班当前在「设备维护」模块存在薄弱环节，建议加强传感器排查相关的实操训练。',
      "根据学情数据，建议为 3 名预警学生推送《传感器基础排查》微课，并布置 2 次虚拟仿真练习。",
      '当前班级整体达标率 78%，其中「场地部署」模块表现最好（84%），「设备维护」模块需重点关注（45%）。',
      "已为您生成教学建议：① 针对薄弱模块推送专项微课；② 布置针对性虚拟仿真任务；③ 安排小组互助学习。",
      '好的，已记录下来。您可以在「训练管理」中查看完整的班级分析报告。',
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];

    setTimeout(() => {
      appendMessage("ai", reply);
    }, 1000 + Math.random() * 600);
  }

  sendBtn?.addEventListener("click", sendMessage);
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
})();

// ====== 工程任务库 — 42 个任务数据 ======
const taskData = [
  {category:"规划设计 业务需求分析",title:"智慧仓业务需求分析",tag1:"规划设计",tag2:"业务需求分析",desc:"以物流规划工程师角色，梳理仓储出入库业务流程，拆解企业仓储核心需求，输出标准化需求分析文档，支撑教师开展学情评价。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"规划设计 设备配置",title:"智慧仓设备配置",tag1:"规划设计",tag2:"设备配置",desc:"结合仓储业务需求匹配自动化、具身机器人设备清单，完成设备参数选型与布局配套配置，形成设备配置方案。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"规划设计 布局规划",title:"智慧仓布局规划",tag1:"规划设计",tag2:"布局规划",desc:"结合仓储业务需求与设备配置情况，完成智慧仓功能区布局设计与动线规划，输出仓储布局方案与布局评价。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"规划设计 仿真分析",title:"智慧仓仿真分析",tag1:"规划设计",tag2:"仿真分析",desc:"基于智慧仓布局方案与设备配置方案，运用物流仿真软件完成仓库运行仿真验证，分析瓶颈并优化方案。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 实施准备与计划",title:"实施部署项目计划书制定",tag1:"场地部署",tag2:"实施准备与计划",desc:"以物流现场工程师角色，编制智慧仓实施部署项目计划书，明确项目范围、工期计划、资源需求与风险管理策略。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 硬件与物流设施部署",title:"弹线贴码",tag1:"场地部署",tag2:"硬件与物流设施部署",desc:"根据仓储布局图纸进行现场弹线定位，完成地面标识、导航二维码及货位编码的精准粘贴与校对。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 硬件与物流设施部署",title:"货架安装",tag1:"场地部署",tag2:"硬件与物流设施部署",desc:"完成仓储货架的现场组装、垂直度校正、水平调整及固定安装，确保货架系统符合安全标准与存储要求。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 硬件与物流设施部署",title:"充电站部署",tag1:"场地部署",tag2:"硬件与物流设施部署",desc:"完成AGV充电站的基础施工、电气接驳、位置标定与系统联调，确保充电设备安全稳定运行。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 硬件与物流设施部署",title:"工作站部署",tag1:"场地部署",tag2:"硬件与物流设施部署",desc:"完成仓储工作站的硬件安装、网络配置、系统部署与功能验证，确保各工作站具备正常作业能力。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 网络与软件系统部署",title:"网络环境部署",tag1:"场地部署",tag2:"网络与软件系统部署",desc:"完成智慧仓网络环境搭建，包括无线AP部署、网络交换机配置、VLAN划分与网络连通性测试。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"场地部署 网络与软件系统部署",title:"智慧仓系统安装部署",tag1:"场地部署",tag2:"网络与软件系统部署",desc:"完成智慧仓管理系统的服务器部署、数据库配置、应用安装与系统初始化，支撑后续仓储业务运行。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 自动化设备装调",title:"设备开箱检查",tag1:"设备装调",tag2:"自动化设备装调",desc:"按照设备开箱验收流程，完成AGV、货架、充电站等设备的开箱检查、型号核对、外观检查与附件清点。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 自动化设备装调",title:"设备安装",tag1:"设备装调",tag2:"自动化设备装调",desc:"完成AGV及相关自动化设备的物理安装、电气接驳与基础功能调试，确保设备达到可运行状态。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 自动化设备装调",title:"设备配置与调试",tag1:"设备装调",tag2:"自动化设备装调",desc:"完成AGV控制参数配置、导航参数标定、安全参数设置与空载/负载运行调试。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"环境建图",tag1:"设备装调",tag2:"具身智能设备装调",desc:"使用SLAM技术完成仓储环境的地图构建与优化，建立高精度环境地图，支撑具身智能设备的自主导航。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"点位标定",tag1:"设备装调",tag2:"具身智能设备装调",desc:"在已构建的环境地图中完成关键作业点位的精确标定，包括工作站、充电站、货架位置等。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"人形机器人设备部署调试",tag1:"设备装调",tag2:"具身智能设备装调",desc:"完成人形机器人的开箱检查、硬件组装、系统初始化与基础运动功能调试。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"人形机器人的任务编排",tag1:"设备装调",tag2:"具身智能设备装调",desc:"使用人形机器人编排工具完成仓储作业任务的流程编排、动作序列设计与任务验证。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"机械臂设备部署调试",tag1:"设备装调",tag2:"具身智能设备装调",desc:"完成机械臂的开箱检查、硬件安装、系统配置与基础功能调试，实现抓取、放置等基础动作。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"机械臂拣选任务编排",tag1:"设备装调",tag2:"具身智能设备装调",desc:"使用机械臂编程工具完成仓储拣选任务的流程编排、动作参数设置与任务执行验证。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"轮式机器人设备部署调试",tag1:"设备装调",tag2:"具身智能设备装调",desc:"完成轮式机器人的开箱检查、硬件组装、系统初始化与基础运动功能调试。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 具身智能设备装调",title:"机器狗设备部署调试",tag1:"设备装调",tag2:"具身智能设备装调",desc:"完成机器狗的开箱检查、硬件组装、系统初始化与基础运动功能调试。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 多设备协同调试",title:"多机协作的入库作业执行",tag1:"设备装调",tag2:"多设备协同调试",desc:"配置多台AGV协同完成入库作业任务，包括任务分配、路径规划、避障协调与作业监控。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备装调 多设备协同调试",title:"多机协作的出库作业执行",tag1:"设备装调",tag2:"多设备协同调试",desc:"配置多台设备协同完成出库作业任务，验证多机协同的出库效率与稳定性。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"机器人训练 智能机械臂训练",title:"视觉抓取数据集构建与模型训练",tag1:"机器人训练",tag2:"智能机械臂训练",desc:"构建机械臂视觉抓取训练数据集，完成目标检测模型训练与模型性能评估。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"机器人训练 智能机械臂训练",title:"模型部署与测试",tag1:"机器人训练",tag2:"智能机械臂训练",desc:"将训练完成的视觉抓取模型部署至机械臂控制系统，完成模型在实际场景中的抓取测试与性能验证。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"机器人训练 具身机器人训练",title:"人形机器人训练",tag1:"机器人训练",tag2:"具身机器人训练",desc:"完成人形机器人在仓储场景中的自主导航、物体识别与搬运任务的训练与优化。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"机器人训练 具身机器人训练",title:"轮式机器人训练",tag1:"机器人训练",tag2:"具身机器人训练",desc:"完成轮式机器人在仓储场景中的路径规划、避障导航与物料搬运任务的训练与优化。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"机器人训练 具身机器人训练",title:"机器狗训练",tag1:"机器人训练",tag2:"具身机器人训练",desc:"完成机器狗在仓储场景中的复杂地形通过、物品巡检与异常报警任务的训练与优化。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 自动化设备维护",title:"智能AGV设备的日常管理与维护",tag1:"设备维护",tag2:"自动化设备维护",desc:"掌握AGV日常维护流程，包括设备点检、电池维护、传感器清洁与软件更新等标准维护操作。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 自动化设备维护",title:"智能AGV工作站的日常管理与维护",tag1:"设备维护",tag2:"自动化设备维护",desc:"掌握工作站日常维护流程，包括工控机维护、外设检查、网络设备维护与系统日志分析。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 自动化设备维护",title:"智能AGV常见故障及维修",tag1:"设备维护",tag2:"自动化设备维护",desc:"学习AGV常见故障的诊断方法，包括定位偏差、通讯中断、路径偏离等故障的原因分析与维修处理。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"人形机器人的日常管理与维护",tag1:"设备维护",tag2:"具身智能设备维护",desc:"掌握人形机器人的日常维护流程，包括关节检查、传感器标定、电池维护与系统更新。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"人形机器人的故障处理",tag1:"设备维护",tag2:"具身智能设备维护",desc:"学习人形机器人常见故障的诊断与处理方法，包括关节异常、传感器失效、姿态失控等故障的排查与修复。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"轮式机器人的日常管理与维护",tag1:"设备维护",tag2:"具身智能设备维护",desc:"掌握轮式机器人的日常维护流程，包括驱动系统检查、传感器标定、电池维护与软件更新。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"轮式机器人的故障处理",tag1:"设备维护",tag2:"具身智能设备维护",desc:"学习轮式机器人常见故障的诊断与处理方法，包括驱动故障、导航异常、通讯中断等故障的排查与修复。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"机器狗的日常管理与维护",tag1:"设备维护",tag2:"具身智能设备维护",desc:"掌握机器狗的日常维护流程，包括关节检查、传感器标定、电池维护与系统更新。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"设备维护 具身智能设备维护",title:"机器狗的故障处理",tag1:"设备维护",tag2:"具身智能设备维护",desc:"学习机器狗常见故障的诊断与处理方法，包括关节异常、传感器失效、姿态失控等故障的排查与修复。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"运作分析 设备效能分析",title:"设备效能指标分析",tag1:"运作分析",tag2:"设备效能分析",desc:"统计AGV等设备的运行效率、故障率、利用率等关键效能指标，分析设备运行瓶颈并提出改进建议。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"运作分析 设备成本分析",title:"设备成本分析",tag1:"运作分析",tag2:"设备效能分析",desc:"分析AGV等设备的采购成本、运行成本、维护成本与折旧成本，评估设备综合运营成本效益。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"运作分析 作业效能分析",title:"作业效能指标分析",tag1:"运作分析",tag2:"作业效能分析",desc:"统计入库出库单量、单货处理时长、订单完成时效、多机协同等待耗时，分析仓储作业瓶颈并优化流程。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"},
  {category:"运作分析 作业成本分析",title:"作业成本分析",tag1:"运作分析",tag2:"作业效能分析",desc:"拆分仓储入库、分拣、出库全流程人工、能耗、设备损耗成本，核算单订单作业成本，提出降本优化策略。",hours:"4 学时",participants:"32 人参与",progress:"57%",teams:"执行小组 8"}
];

// 标签颜色映射
const tagColorMap = {
  "规划设计":"violet-tag","场地部署":"blue-tag","设备装调":"lime-tag",
  "机器人训练":"orange-tag","设备维护":"rose-tag","运作分析":"cyan-tag"
};

// 渲染任务卡片
function renderTaskCards() {
  const grid = document.getElementById("task-grid");
  if (!grid) return;

  grid.innerHTML = taskData.map(t => {
    const catParts = t.category.split(" ");
    const subTag = catParts.length > 1 ? catParts[1] : t.tag2;
    return `
      <article class="task-card horizontal-task-card" data-category="${t.category}" data-title="${t.title}">
        <div class="task-image agv-image">
          <div class="scene-agv"><i></i></div>
          <div class="scene-rack one"></div>
          <div class="scene-rack two"></div>
        </div>
        <div class="task-card-body">
          <div class="task-card-top">
            <div class="tag-row">
              <span class="tag ${tagColorMap[t.tag1] || "violet-tag"}">${t.tag1}</span>
              <span class="tag lime-tag">${subTag}</span>
            </div>
          </div>
          <div class="task-title-row">
            <h3>${t.title}</h3>
          </div>
          <p>${t.desc}</p>
          <div class="task-card-meta">
            <span>${t.hours}</span>
            <span>${t.participants}</span>
          </div>
          <div class="task-card-foot">
            <div class="task-progress-block">
              <div><small>任务进度</small><b>${t.progress}</b></div>
              <div class="progress"><i style="width:${t.progress}"></i></div>
            </div>
            <div class="task-micro-stats">
              <span>${t.teams}</span>
            </div>
            <div class="task-card-actions">
              <button class="secondary-action task-action">任务设置</button>
              <button class="secondary-action task-action">学员管理</button>
              <button class="secondary-action task-action">进度管理</button>
              <button class="secondary-action task-action">课后管理</button>
              <button class="primary-inline-action task-action" data-jump="workbench">查看任务</button>
              <div class="task-more-wrapper">
                <button class="task-more-btn" title="更多操作">⋯</button>
                <div class="task-more-menu">
                  <button class="task-more-item" data-action="edit-task">任务编辑</button>
                  <button class="task-more-item danger" data-action="delete-task">删除任务</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 页面加载时渲染
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderTaskCards);
} else {
  renderTaskCards();
}

// ====== 任务工作台：步骤导航与切换 ======
(function() {
  const stepItems = document.querySelectorAll(".wb-step-item");
  const panes = {
    theory: document.getElementById("pane-theory"),
    step1: document.getElementById("pane-step1"),
    step2: document.getElementById("pane-step2"),
    step3: document.getElementById("pane-step3"),
    step4: document.getElementById("pane-step4"),
    step5: document.getElementById("pane-step5"),
    summary: document.getElementById("pane-summary"),
  };
  const progressText = document.getElementById("step-progress-text");
  const progressBar = document.getElementById("step-progress-bar");

  const stepOrder = ["theory", "step1", "step2", "step3", "step4", "step5", "summary"];
  const currentStepIdx = { value: 0 }; // index in stepOrder

  function getStepIndex(stepId) {
    return stepOrder.indexOf(stepId);
  }

  function switchToStep(stepId) {
    // Hide all panes
    Object.values(panes).forEach(p => { if (p) p.classList.remove("active"); });
    // Show target pane
    const target = panes[stepId];
    if (target) target.classList.add("active");

    // Update step items
    const idx = getStepIndex(stepId);
    stepItems.forEach((item, i) => {
      item.classList.remove("active");
      const ds = item.dataset.step;
      const itemIdx = getStepIndex(ds);
      if (itemIdx < idx) item.classList.add("completed");
      if (ds === stepId) item.classList.add("active");
    });

    // Update progress
    const total = stepOrder.length;
    const progress = Math.round(((idx + 1) / total) * 100);
    if (progressText) progressText.textContent = `${idx + 1}/${total}`;
    if (progressBar) progressBar.style.width = progress + "%";

    currentStepIdx.value = idx;
  }

  // Click step items
  stepItems.forEach(item => {
    item.addEventListener("click", () => {
      const stepId = item.dataset.step;
      if (stepId) switchToStep(stepId);
    });
  });

  // Next / Prev buttons
  document.querySelectorAll(".step-next").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.next;
      if (next) switchToStep(next);
    });
  });
  document.querySelectorAll(".step-prev").forEach(btn => {
    btn.addEventListener("click", () => {
      const prev = btn.dataset.prev;
      if (prev) switchToStep(prev);
    });
  });

  // Init: show theory
  switchToStep("theory");

  // ====== 文件上传交互 ======
  document.querySelectorAll(".upload-area").forEach(area => {
    const fileInput = area.querySelector('input[type="file"]');
    const uploadList = area.parentElement.querySelector(".upload-list");

    // Click to upload
    area.addEventListener("click", () => fileInput?.click());

    // File selected
    fileInput?.addEventListener("change", () => {
      const files = fileInput.files;
      if (!files || !files.length || !uploadList) return;

      Array.from(files).forEach(file => {
        const item = document.createElement("div");
        item.className = "upload-item";

        const icon = file.type.startsWith("image") ? "📷" : file.type.startsWith("video") ? "🎬" : "📄";
        const size = (file.size / (1024 * 1024)).toFixed(1) + " MB";

        item.innerHTML = `
          <span class="upload-item-icon">${icon}</span>
          <div class="upload-item-info">
            <b>${file.name}</b>
            <small>${size} · 已上传</small>
          </div>
          <span class="upload-item-status done">✓</span>
          <button class="upload-item-del">×</button>
        `;

        item.querySelector(".upload-item-del").addEventListener("click", () => item.remove());
        uploadList.appendChild(item);
      });

      fileInput.value = ""; // reset
    });

    // Drag & drop
    area.addEventListener("dragover", (e) => { e.preventDefault(); area.style.borderColor = "var(--primary)"; area.style.background = "#f6fdfb"; });
    area.addEventListener("dragleave", () => { area.style.borderColor = ""; area.style.background = ""; });
    area.addEventListener("drop", (e) => {
      e.preventDefault();
      area.style.borderColor = "";
      area.style.background = "";
      const files = e.dataTransfer.files;
      if (files.length && fileInput) {
        // For drop, we simulate via DataTransfer
        const dt = new DataTransfer();
        Array.from(files).forEach(f => dt.items.add(f));
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event("change"));
      }
    });
  });

  // Upload delete buttons (existing)
  document.querySelectorAll(".upload-item-del").forEach(btn => {
    btn.addEventListener("click", () => btn.closest(".upload-item")?.remove());
  });

  // ====== AI 智能体聊天 ======
  const aiInput = document.getElementById("ai-input");
  const aiSend = document.getElementById("ai-send");
  const aiMessages = document.getElementById("ai-messages");
  const aiClear = document.getElementById("ai-clear");

  const aiReplies = [
    "场地检查需要关注以下几个关键点：\n1. **地面平整度**：AGV运行区域地面平整度误差应小于±5mm\n2. **导航标线**：磁条或二维码标签安装区域需保持清洁\n3. **空间尺寸**：通道宽度需满足AGV最小转弯半径要求\n4. **环境光照**：激光导航AGV需避免强光直射干扰",
    "AGV调试的基本步骤：\n① 检查设备供电和通讯状态\n② 启动AGV控制台软件\n③ 下发空载运行指令\n④ 观察运行轨迹并记录偏差\n⑤ 根据数据调整参数\n⑥ 重复测试直至达标",
    "常见故障排除：\n- **定位偏差过大**：检查反光板/二维码是否清洁\n- **通讯中断**：检查网络连接和IP配置\n- **急停触发**：检查安全传感器是否有遮挡\n- **路径偏离**：重新标定导航磁条或二维码",
    "设备安装注意事项：\n1. 充电站需远离水源和易燃物\n2. 导航磁条安装需保证水平且无气泡\n3. 工作站终端需固定牢固\n4. 所有线缆需走线槽保护",
    "验收报告应包含以下内容：\n1. 场地检查记录及照片\n2. 设备安装过程记录\n3. 系统配置参数截图\n4. 调试运行数据记录\n5. 异常处理记录\n6. 最终验收结论"
  ];

  function addAiMessage(role, content) {
    if (!aiMessages) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role}`;
    const avatar = role === "ai" ? "🤖" : "👤";
    // Convert newlines to HTML
    const htmlContent = content
      .replace(/</g, "&lt;")
      .replace(/\n/g, "<br>")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
    msg.innerHTML = `
      <div class="ai-msg-avatar">${avatar}</div>
      <div class="ai-msg-bubble"><p>${htmlContent}</p></div>
    `;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function sendAiMessage() {
    if (!aiInput || !aiMessages) return;
    const text = aiInput.value.trim();
    if (!text) return;
    aiInput.value = "";

    addAiMessage("user", text);

    // Simulate AI reply
    setTimeout(() => {
      const reply = aiReplies[Math.floor(Math.random() * aiReplies.length)];
      addAiMessage("ai", reply);
    }, 600 + Math.random() * 400);
  }

  aiSend?.addEventListener("click", sendAiMessage);
  aiInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendAiMessage();
    }
  });

  aiClear?.addEventListener("click", () => {
    if (!aiMessages) return;
    // Keep only the first welcome message
    while (aiMessages.children.length > 1) {
      aiMessages.removeChild(aiMessages.lastChild);
    }
  });

})();

// ====== 任务管理 - 两级视图切换 + 评分弹窗交互 ======
(function() {
  const tasksView = document.getElementById("tm-tasks-view");
  const modal = document.getElementById("tm-modal");
  const modalClose = document.getElementById("tm-modal-close");
  const modalGroup = document.getElementById("tm-modal-group");

  // 从任务列表进入小组进度看板
  document.querySelectorAll(".tl-progress-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".tl-row");
      const taskName = row?.querySelector("span b")?.textContent || "";
      const taskCell = row?.querySelector("span:nth-child(2)")?.textContent || "";
      const classCell = row?.querySelector("span:nth-child(4)")?.textContent || "";

      const titleEl = document.getElementById("gb-task-title");
      const tagEl = document.getElementById("gb-task-tag");
      if (titleEl) titleEl.textContent = taskName;
      if (tagEl) tagEl.textContent = taskCell;

      // Update class info
      const metaEl = document.querySelector(".gb-meta .wb-duration");
      if (metaEl) metaEl.textContent = classCell;

      tasksView?.classList.add("tasks-view-board");
    });
  });

  // 返回任务列表
  document.getElementById("gb-back")?.addEventListener("click", () => {
    tasksView?.classList.remove("tasks-view-board");
  });

  // 小组评分按钮
  document.querySelectorAll(".tm-score-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".tm-group-row");
      if (!row || !modal) return;
      const groupName = row.querySelector(".tm-group-label b")?.textContent || "小组";
      if (modalGroup) modalGroup.textContent = groupName;
      modal.classList.add("open");
    });
  });

  // 关闭评分弹窗
  modalClose?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  // 查看按钮
  document.querySelectorAll(".tm-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".tm-group-row");
      const groupName = row?.querySelector(".tm-group-label b")?.textContent || "小组";
      showToast("查看小组", `${groupName} - 详细进度`);
    });
  });

  // 提交评分
  document.querySelectorAll(".tm-score-submit").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".tm-step-score-card");
      const input = card?.querySelector(".tm-score-input");
      const score = input?.value;
      if (!score || score < 0 || score > 100) {
        showToast("提示", "请输入0-100的分数");
        return;
      }
      const stepName = card?.querySelector(".tm-step-score-header b")?.textContent || "";
      const group = modalGroup?.textContent || "";
      showToast("评分成功", `${group} - ${stepName}：${score}分`);
      const status = card?.querySelector(".tm-step-score-status");
      if (status) {
        status.className = "tm-step-score-status scored";
        status.textContent = `已评分 ${score}分`;
      }
      card?.classList.remove("active");
      if (input) input.value = "";
    });
  });

  // 导出进度
  document.querySelector(".gb-export-btn")?.addEventListener("click", () => {
    const task = document.getElementById("gb-task-title")?.textContent || "";
    showToast("导出中", `「${task}」小组进度数据正在导出...`);
  });

  // ===== 小组/个人维度切换 =====
  const modeBtns = document.querySelectorAll(".tm-mode-btn");
  const allBoardRows = document.querySelectorAll(".tm-group-row");

  function switchBoardMode(mode) {
    // 切换按钮激活态
    modeBtns.forEach(btn => btn.classList.toggle("active", btn.dataset.mode === mode));

    // 切换汇总卡片
    document.querySelectorAll(".tm-summary").forEach(el => {
      el.style.display = el.dataset.mode === mode ? "flex" : "none";
    });

    // 切换看板行
    allBoardRows.forEach(row => {
      // 没有 data-mode 的是小组行（兼容旧数据），有的是个人行
      const rowMode = row.dataset.mode || "group";
      row.style.display = rowMode === mode ? "" : "none";
    });
  }

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      switchBoardMode(btn.dataset.mode);
    });
  });

  // 筛选交互（模拟）
  document.querySelectorAll("#tl-unit, #tl-status, #tl-class").forEach(sel => {
    sel.addEventListener("change", () => showToast("筛选已更新", "实训任务列表已刷新"));
  });
  document.getElementById("tl-search")?.addEventListener("input", () => showToast("搜索中", "请稍候..."));

  // 新建任务
  document.getElementById("tl-add-task")?.addEventListener("click", () => {
    showToast("新建任务", "打开新建任务表单");
  });

})();
