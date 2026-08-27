/* Quality Intelligence Dashboard — Stage 1: demo data and UI behaviour */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const dashboardData = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
  trend: [90.4, 90.7, 91.3, 90.9, 92.1, 92.8, 91.6, 94.2],
  target: 93,
  kpis: [
    { id: "supplier", name: "Supplier quality", value: 94.2, suffix: "/ 100", target: "95.0", delta: "+2.6", status: "warning", spark: "2,24 13,20 25,22 36,17 48,18 60,10 72,7" },
    { id: "nc", name: "NC resolution", value: 88, suffix: "%", target: "90%", delta: "+6.1", status: "warning", spark: "2,23 13,19 25,17 36,20 48,12 60,15 72,6" },
    { id: "inspection", name: "Inspection pass rate", value: 96.4, suffix: "%", target: "95%", delta: "+1.4", status: "good", spark: "2,24 13,22 25,17 36,19 48,11 60,9 72,4" },
    { id: "ec", name: "EC on-time completion", value: 92, suffix: "%", target: "90%", delta: "+4.0", status: "good", spark: "2,18 13,19 25,12 36,16 48,10 60,12 72,5" }
  ],
  suppliers: [
    { initial: "A", name: "Atlas Components", score: 97.8, ncs: 1, status: "good", color: "#83e2b1" },
    { initial: "N", name: "Nexon Systems", score: 94.1, ncs: 3, status: "warning", color: "#8ac8ff" },
    { initial: "P", name: "Prism Metals", score: 87.6, ncs: 6, status: "critical", color: "#f1c86e" }
  ],
  categories: [
    { name: "Surface / finish", count: 5, color: "var(--warning)" },
    { name: "Dimensions", count: 3, color: "var(--accent)" },
    { name: "Documentation", count: 2, color: "var(--blue)" },
    { name: "Other", count: 2, color: "var(--dim)" }
  ],
  workload: [
    { name: "Incoming Inspection", percent: 27, hours: 48, color: "var(--accent)" },
    { name: "Scrapping", percent: 18, hours: 32, color: "var(--warning)" },
    { name: "Engineering Change", percent: 14, hours: 25, color: "var(--blue)" },
    { name: "Non-Conformities", percent: 12, hours: 21, color: "#b494f6" },
    { name: "Other activities", percent: 29, hours: 50, color: "var(--dim)" }
  ],
  roles: [
    { activity: "Incoming Inspection", process: "Sample plan review", lead: "D.M.", support: "D.S." },
    { activity: "Engineering Change", process: "EC validation", lead: "M.Y.", support: "D.N." },
    { activity: "Scrapping", process: "Disposition decision", lead: "D.M.", support: "M.Y." }
  ],
  tasks: [
    { title: "Follow up: Prism Metals 8D", sub: "Supplier corrective action", due: "Today", priority: "critical" },
    { title: "Review EC-1842 validation", sub: "Engineering change", due: "Tomorrow", priority: "high" },
    { title: "Confirm sample plan — Atlas", sub: "Incoming inspection", due: "Friday", priority: "high" },
    { title: "Prepare monthly KPI report", sub: "Management reporting", due: "01 Sep", priority: "normal" }
  ],
  focus: [
    { title: "Prism Metals corrective action", due: "Due today", status: "critical" },
    { title: "2 ECs waiting for validation", due: "Tomorrow", status: "warning" },
    { title: "August KPI report", due: "01 Sep", status: "warning" }
  ]
};

const translations = {
  en: {
    navDashboard: "Dashboard", navQuality: "Quality", navSuppliers: "Suppliers", navEngineering: "Engineering", navActivities: "Activities", navTasks: "Tasks", navSettings: "Settings", qualityManager: "Quality manager", workspace: "OPERATIONS WORKSPACE", dashboardTitle: "Management dashboard", updated: "Updated", overview: "OVERVIEW", welcomeTitle: "Good morning, Dobromir.", welcomeCopy: "Here is the quality pulse for August. Three items need your attention today.", demoLabel: "See the story", filters: "Filters", month: "Month", supplier: "Supplier", status: "Status", resetFilters: "Reset filters", overallScore: "OVERALL SCORE", operationalHealth: "Operational health", onTrack: "On track", scoreDescription: "Stable quality performance with improving supplier trends.", vsLastMonth: "vs. last month", scoreRule: "Weighted KPI score • configurable thresholds", priorityFocus: "PRIORITY FOCUS", attentionNeeded: "Attention needed", viewAllTasks: "View all tasks", performance: "PERFORMANCE", keyIndicators: "Key indicators", monthlyTrend: "MONTHLY TREND", qualityMomentum: "Quality momentum", overallScoreSmall: "Overall score", target: "Target", trendNote: "Score is 3.8 points above the January baseline.", viewHistory: "View history", ncThisMonth: "NCs this month", comparedPrevious: "compared with July", openNcRegister: "Open NC register", supplierPerformance: "SUPPLIER PERFORMANCE", supplierQuality: "Supplier quality", viewSupplierReport: "View supplier report", incomingInspection: "INCOMING INSPECTION", inspectionOverview: "Inspection overview", inspections: "inspections", vsJuly: "vs. July", passRate: "Pass rate", hoursLogged: "Hours logged", relatedNcs: "Related NCs", openInspectionLog: "Open inspection log", activityWorkload: "ACTIVITY WORKLOAD", whereTimeGoes: "Where time goes", thisMonth: "this month", timeByActivity: "Approximate time by activity", details: "Details", rolesSubprocesses: "ROLES & SUBPROCESSES", ownershipMap: "Ownership map", manageResponsibilities: "Manage responsibilities", followUps: "FOLLOW-UPS", nextActions: "Next actions", thisWeek: "THIS WEEK", managementInsight: "MANAGEMENT INSIGHT", insightTitle: "Quality is moving in the right direction.", insightCopy: "Supplier performance improved while NC volume decreased. Incoming inspection workload is the only metric trending upward.", exploreInsight: "Explore insight", settings: "SETTINGS", displayPreferences: "Display preferences", language: "Language", theme: "Theme", skipDemo: "Skip demo"
  },
  bg: {
    navDashboard: "Табло", navQuality: "Качество", navSuppliers: "Доставчици", navEngineering: "Инженеринг", navActivities: "Дейности", navTasks: "Задачи", navSettings: "Настройки", qualityManager: "Мениджър качество", workspace: "ОПЕРАТИВНО ПРОСТРАНСТВО", dashboardTitle: "Управленско табло", updated: "Обновено", overview: "ОБЗОР", welcomeTitle: "Добро утро, Добромир.", welcomeCopy: "Ето качественият пулс за август. Три елемента изискват внимание днес.", demoLabel: "Виж историята", filters: "Филтри", month: "Месец", supplier: "Доставчик", status: "Статус", resetFilters: "Нулирай филтрите", overallScore: "ОБЩ РЕЗУЛТАТ", operationalHealth: "Оперативно здраве", onTrack: "По план", scoreDescription: "Стабилно качество с подобряващи се тенденции при доставчиците.", vsLastMonth: "спрямо миналия месец", scoreRule: "Претеглен KPI резултат • настройваеми прагове", priorityFocus: "ПРИОРИТЕТЕН ФОКУС", attentionNeeded: "Нужно внимание", viewAllTasks: "Виж всички задачи", performance: "ЕФЕКТИВНОСТ", keyIndicators: "Ключови показатели", monthlyTrend: "МЕСЕЧНА ТЕНДЕНЦИЯ", qualityMomentum: "Динамика на качеството", overallScoreSmall: "Общ резултат", target: "Цел", trendNote: "Резултатът е с 3.8 точки над януарската база.", viewHistory: "Виж история", ncThisMonth: "NC този месец", comparedPrevious: "спрямо юли", openNcRegister: "Отвори NC регистър", supplierPerformance: "ПРЕДСТАВЯНЕ НА ДОСТАВЧИЦИ", supplierQuality: "Качество на доставчиците", viewSupplierReport: "Виж доклад за доставчици", incomingInspection: "ВХОДЯЩ КОНТРОЛ", inspectionOverview: "Преглед на контрола", inspections: "инспекции", vsJuly: "спрямо юли", passRate: "Успеваемост", hoursLogged: "Отчетени часове", relatedNcs: "Свързани NC", openInspectionLog: "Отвори дневник", activityWorkload: "НАТОВАРЕНОСТ ПО ДЕЙНОСТИ", whereTimeGoes: "Разпределение на времето", thisMonth: "този месец", timeByActivity: "Приблизително време по дейност", details: "Детайли", rolesSubprocesses: "РОЛИ И ПОДПРОЦЕСИ", ownershipMap: "Карта на отговорностите", manageResponsibilities: "Управлявай отговорности", followUps: "ПОСЛЕДВАЩИ ДЕЙСТВИЯ", nextActions: "Следващи действия", thisWeek: "ТАЗИ СЕДМИЦА", managementInsight: "УПРАВЛЕНСКИ ИЗВОД", insightTitle: "Качеството се движи в правилната посока.", insightCopy: "Представянето на доставчиците се подобри, а NC намаляха. Натоварването при входящия контрол е единственият растящ показател.", exploreInsight: "Разгледай извода", settings: "НАСТРОЙКИ", displayPreferences: "Предпочитания за изглед", language: "Език", theme: "Тема", skipDemo: "Пропусни демото"
  }
};

Object.assign(translations.en, { navRoles: "Roles", navRecords: "Data & records", editProfile: "Edit profile", openSettings: "Open settings", resetDemoData: "Reset saved demo data", addData: "Add data", addSupplier: "Add supplier", addTask: "Add task", dataHub: "DATA & RECORDS", quickCapture: "Quick capture", quickCaptureCopy: "Add demo records now. They are stored only in this browser until the SQL stage.", newNc: "New NC", logQualityIssue: "Log quality issue", newInspection: "New inspection", logIncomingCheck: "Log incoming check", newEc: "New EC", logEngineeringChange: "Log engineering change", newTask: "New task", createFollowUp: "Create follow-up", interfaceScale: "Interface scale", interfaceScaleHelp: "Makes menus, cards and controls easier to see on a laptop.", fontSize: "Text size", fontSizeHelp: "Adjusts dashboard text without changing your saved data.", yourWorkspace: "Your workspace", profileIntro: "Start with your first and last name. You can change your role later from the profile menu.", firstName: "First name", lastName: "Last name", position: "Position", saveProfile: "Save profile", addRecord: "Add a record", recordIntro: "Create a demo entry. It will update the dashboard immediately and be saved in this browser.", recordType: "Record type", recordName: "Name / title", scoreOrHours: "Score / hours", note: "Note", saveRecord: "Save record", updated: "Windows time" });
Object.assign(translations.bg, { navRoles: "Роли", navRecords: "Данни и регистри", editProfile: "Редактирай профила", openSettings: "Отвори настройки", resetDemoData: "Нулирай записаните demo данни", addData: "Добави данни", addSupplier: "Добави доставчик", addTask: "Добави задача", dataHub: "ДАННИ И РЕГИСТРИ", quickCapture: "Бързо добавяне", quickCaptureCopy: "Добавяй demo записи сега. Те се пазят само в този браузър до SQL етапа.", newNc: "Нова NC", logQualityIssue: "Добави проблем с качеството", newInspection: "Нова инспекция", logIncomingCheck: "Добави входящ контрол", newEc: "Нова EC", logEngineeringChange: "Добави инженерна промяна", newTask: "Нова задача", createFollowUp: "Създай последващо действие", interfaceScale: "Мащаб на интерфейса", interfaceScaleHelp: "Прави менюта, карти и контроли по-видими на лаптоп.", fontSize: "Размер на текста", fontSizeHelp: "Променя текста в таблото без да променя данните.", yourWorkspace: "Твоето работно пространство", profileIntro: "Започни с първо и фамилно име. По-късно можеш да промениш позицията си от профилното меню.", firstName: "Първо име", lastName: "Фамилия", position: "Позиция", saveProfile: "Запази профила", addRecord: "Добави запис", recordIntro: "Създай demo запис. Той ще обнови таблото веднага и ще се запази в този браузър.", recordType: "Тип запис", recordName: "Име / заглавие", scoreOrHours: "Резултат / часове", note: "Бележка", saveRecord: "Запази записа", updated: "Час на Windows" });

const defaultDashboardData = { suppliers: structuredClone(dashboardData.suppliers), tasks: structuredClone(dashboardData.tasks) };
let state = { month: "aug", supplier: "all", status: "all", language: "en", theme: "dark", demoTimer: null, demoInterval: null, profile: null, records: [], extras: { nc: 0, inspections: 0, hours: 0 }, interfaceScale: 100, fontSize: 100, editingSupplier: null };
let toastTimer;

function slugify(value) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }

function loadSavedWorkspace() {
  try {
    const saved = JSON.parse(localStorage.getItem("qi-dashboard-data"));
    if (saved?.suppliers) dashboardData.suppliers = saved.suppliers;
    if (saved?.tasks) dashboardData.tasks = saved.tasks;
    if (saved?.records) state.records = saved.records;
    if (saved?.extras) state.extras = { ...state.extras, ...saved.extras };
    state.profile = JSON.parse(localStorage.getItem("qi-dashboard-profile"));
    const preferences = JSON.parse(localStorage.getItem("qi-dashboard-preferences"));
    if (preferences) { state.language = preferences.language || "en"; state.theme = preferences.theme || "dark"; state.interfaceScale = preferences.interfaceScale || 100; state.fontSize = preferences.fontSize || 100; }
  } catch { localStorage.removeItem("qi-dashboard-data"); }
}

function saveWorkspaceData() { localStorage.setItem("qi-dashboard-data", JSON.stringify({ suppliers: dashboardData.suppliers, tasks: dashboardData.tasks, records: state.records, extras: state.extras })); }
function savePreferences() { localStorage.setItem("qi-dashboard-preferences", JSON.stringify({ language: state.language, theme: state.theme, interfaceScale: state.interfaceScale, fontSize: state.fontSize })); }

function updateClock() {
  const now = new Date();
  const locale = state.language === "bg" ? "bg-BG" : "en-GB";
  $("#lastUpdated").textContent = now.toLocaleString(locale, { weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function renderProfile() {
  const profile = state.profile || { firstName: "Dobromir", lastName: "", position: state.language === "bg" ? "Мениджър качество" : "Quality manager" };
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  $("#profileName").textContent = fullName;
  $("#profileRole").textContent = profile.position;
  $("#profileAvatar").textContent = `${profile.firstName?.[0] || "D"}${profile.lastName?.[0] || "M"}`.toUpperCase();
}

function renderSupplierOptions() {
  const select = $("#supplierFilter");
  const desired = state.supplier;
  select.innerHTML = `<option value="all">${state.language === "bg" ? "Всички доставчици" : "All suppliers"}</option>${dashboardData.suppliers.map(item => `<option value="${slugify(item.name)}">${item.name}</option>`).join("")}`;
  select.value = [...select.options].some(option => option.value === desired) ? desired : "all";
  state.supplier = select.value;
}

function statusLabel(status) {
  const labels = { good: state.language === "bg" ? "Добър" : "Good", warning: state.language === "bg" ? "Внимание" : "Warning", critical: state.language === "bg" ? "Критичен" : "Critical" };
  return labels[status];
}

function filteredFactor() {
  let factor = 1;
  if (state.supplier === "prism") factor -= .055;
  if (state.supplier === "atlas") factor += .02;
  if (state.status === "critical") factor -= .08;
  if (state.status === "good") factor += .015;
  const monthly = { jan: -.04, feb: -.035, mar: -.028, apr: -.035, may: -.02, jun: -.014, jul: -.026, aug: 0, all: 0 };
  return factor + (monthly[state.month] || 0);
}

function number(value, decimals = 1) { return Number(value).toFixed(decimals); }

function renderKpis() {
  const factor = filteredFactor();
  const colors = { good: "var(--accent)", warning: "var(--warning)", critical: "var(--critical)" };
  const soft = { good: "var(--accent-soft)", warning: "rgba(241,200,110,.09)", critical: "rgba(255,120,115,.09)" };
  $("#kpiGrid").innerHTML = dashboardData.kpis.map(kpi => {
    const value = kpi.id === "supplier" ? number(kpi.value * factor) : kpi.id === "inspection" ? number(kpi.value * factor) : Math.round(kpi.value * factor);
    const status = value >= (kpi.id === "supplier" ? 95 : 90) ? "good" : kpi.status;
    return `<article class="kpi-card" style="--kpi-color:${colors[status]};--kpi-soft:${soft[status]}">
      <div class="kpi-top"><span>${kpi.name}</span><span class="kpi-status">${statusLabel(status)}</span></div>
      <div class="kpi-value"><strong>${value}</strong><span>${kpi.suffix}</span></div>
      <div class="kpi-bottom"><span>Target ${kpi.target}</span><b>↗ ${kpi.delta}</b></div>
      <svg class="kpi-spark" viewBox="0 0 74 27" aria-hidden="true"><polyline points="${kpi.spark}" /></svg>
    </article>`;
  }).join("");
}

function renderFocus() {
  const focus = state.status === "good" ? dashboardData.focus.slice(1) : dashboardData.focus;
  $("#focusCount").textContent = String(focus.length).padStart(2, "0");
  $("#focusList").innerHTML = focus.map(item => `<div class="focus-item"><i class="focus-dot ${item.status}"></i><strong>${item.title}</strong><small>${item.due}</small></div>`).join("");
}

function renderCategories() {
  const factor = state.supplier === "prism" ? 1.5 : state.supplier === "atlas" ? .6 : 1;
  $("#categoryBars").innerHTML = dashboardData.categories.map(item => {
    const count = Math.max(1, Math.round(item.count * factor));
    return `<div class="category-row"><span>${item.name}</span><div class="category-track"><i style="--bar-color:${item.color};width:${count / 8 * 100}%"></i></div><b>${count}</b></div>`;
  }).join("");
}

function renderSuppliers() {
  const supply = state.supplier === "all" ? dashboardData.suppliers : dashboardData.suppliers.filter(item => slugify(item.name) === state.supplier);
  $("#supplierTable").innerHTML = `<div class="supplier-head"><span>Supplier</span><span>Score</span><span>NCs</span><span>Status</span></div>${supply.map(item => `<div class="supplier-row"><span class="supplier-name"><i class="supplier-symbol" style="--supplier-bg:${item.color}20;--supplier-color:${item.color}">${item.initial}</i>${item.name}<button class="supplier-edit" type="button" data-supplier="${encodeURIComponent(item.name)}" aria-label="Edit ${item.name}">✎</button></span><span class="score-small">${number(item.score * (state.month === "jul" ? .975 : 1))}</span><span>${item.ncs}</span><span class="status-text ${item.status}">${statusLabel(item.status)}</span></div>`).join("")}`;
  $$(".supplier-edit").forEach(button => button.addEventListener("click", () => openRecordModal("supplier", dashboardData.suppliers.find(item => item.name === decodeURIComponent(button.dataset.supplier)))));
}

function renderWorkload() {
  const boost = state.supplier === "prism" ? 5 : 0;
  const total = dashboardData.workload.reduce((sum, item) => sum + item.hours, 0) + boost + state.extras.hours;
  $("#hoursTotal").innerHTML = `${total}h <small>${state.language === "bg" ? "този месец" : "this month"}</small>`;
  $("#workloadList").innerHTML = dashboardData.workload.map(item => {
    const percent = item.name === "Incoming Inspection" ? item.percent + boost : item.percent;
    const hours = item.name === "Incoming Inspection" ? item.hours + boost + state.extras.hours : item.hours;
    return `<div class="workload-row"><span>${item.name}</span><div class="workload-track"><i style="--workload-color:${item.color};width:${percent}%"></i></div><b>${hours}h · ${percent}%</b></div>`;
  }).join("");
}

function renderRoles() {
  $("#roleList").innerHTML = dashboardData.roles.map(item => `<div class="role-item"><div class="role-top"><strong>${item.activity}</strong><span>${item.process}</span></div><div class="role-people"><span class="person-chip">${item.lead}</span><small>${state.language === "bg" ? "Отговорен" : "Responsible"}</small><span class="person-chip support">${item.support}</span><small>${state.language === "bg" ? "Подкрепа" : "Support"}</small></div></div>`).join("");
}

function renderTasks() {
  $("#taskList").innerHTML = dashboardData.tasks.map(item => `<div class="task-item"><i class="priority-dot ${item.priority}"></i><div class="task-copy"><strong>${item.title}</strong><small>${item.sub}</small></div><span class="task-due ${item.priority === "critical" ? "overdue" : ""}">${item.due}</span></div>`).join("");
  $("#taskBadge").textContent = dashboardData.tasks.length;
}

function renderTrend() {
  const svg = $("#trendChart");
  const width = 690, height = 270, left = 26, right = 26, top = 20, bottom = 40;
  const data = dashboardData.trend.map(v => Math.min(99.5, v * filteredFactor()));
  const min = Math.min(87, Math.floor(Math.min(...data) / 5) * 5 - 1), max = 98;
  const point = (value, index) => ({ x: left + index * ((width - left - right) / (data.length - 1)), y: top + (max - value) / (max - min) * (height - top - bottom) });
  const points = data.map(point);
  const line = points.map(({x,y}) => `${x},${y}`).join(" ");
  const area = `${left},${height-bottom} ${line} ${width-right},${height-bottom}`;
  const targetY = point(dashboardData.target, 0).y;
  const grid = [min + 1, min + (max - min) / 3, min + (max - min) / 3 * 2, max - 1].map(value => `<line class="grid-line" x1="${left}" x2="${width-right}" y1="${point(value,0).y}" y2="${point(value,0).y}"/><text class="chart-text" x="0" y="${point(value,0).y + 3}">${Math.round(value)}</text>`).join("");
  const labels = dashboardData.months.map((month, index) => `<text class="chart-text" text-anchor="middle" x="${points[index].x}" y="${height-14}">${month}</text>`).join("");
  const circles = points.map((p, index) => `<circle class="chart-point" data-index="${index}" data-value="${data[index].toFixed(1)}" data-month="${dashboardData.months[index]}" cx="${p.x}" cy="${p.y}" r="4" tabindex="0" aria-label="${dashboardData.months[index]}, ${data[index].toFixed(1)}"></circle>`).join("");
  svg.innerHTML = `<defs><linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".19"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>${grid}<line class="chart-target" x1="${left}" x2="${width-right}" y1="${targetY}" y2="${targetY}"/><text class="chart-text" x="${width-right-2}" y="${targetY-7}" text-anchor="end">TARGET 93</text><polygon class="chart-area" points="${area}"/><polyline class="chart-line" points="${line}"/>${circles}${labels}`;
  $$(".chart-point", svg).forEach(circle => {
    const show = event => { const tooltip = $("#chartTooltip"); tooltip.innerHTML = `${circle.dataset.month}<strong>${circle.dataset.value} / 100</strong>Target: ${dashboardData.target}`; tooltip.style.display = "block"; tooltip.style.left = `${event.offsetX || circle.cx.baseVal.value}px`; tooltip.style.top = `${Math.max(10, (event.offsetY || circle.cy.baseVal.value) - 58)}px`; };
    circle.addEventListener("mouseenter", show); circle.addEventListener("focus", show);
    circle.addEventListener("mouseleave", () => $("#chartTooltip").style.display = "none"); circle.addEventListener("blur", () => $("#chartTooltip").style.display = "none");
  });
}

function animateScore(target, duration = 1050) {
  const start = performance.now();
  const ring = $("#scoreRing"), label = $("#scoreValue");
  function step(now) { const progress = Math.min(1, (now - start) / duration); const eased = 1 - Math.pow(1 - progress, 3); const value = target * eased; ring.style.setProperty("--score", value); label.textContent = number(value); if (progress < 1) requestAnimationFrame(step); }
  requestAnimationFrame(step);
}

function updateHero() {
  const score = Math.min(99.4, 94.2 * filteredFactor());
  const nc = Math.max(3, Math.round(12 / filteredFactor())) + state.extras.nc;
  const inspection = Math.round(168 * (state.supplier === "prism" ? 1.14 : 1)) + state.extras.inspections;
  const scoreLevel = score >= 95 ? "good" : score >= 90 ? "warning" : "critical";
  const scoreLabels = { good: state.language === "bg" ? "Добър резултат" : "Good performance", warning: state.language === "bg" ? "Наблюдение" : "Watch", critical: state.language === "bg" ? "Нужно действие" : "Action needed" };
  const scoreColors = { good: "var(--accent)", warning: "var(--warning)", critical: "var(--critical)" };
  const statusPill = $("#scoreStatus").closest(".status-pill");
  statusPill.className = `status-pill ${scoreLevel}`;
  $("#scoreRing").style.setProperty("--score-color", scoreColors[scoreLevel]);
  $("#scoreStatus").textContent = scoreLabels[scoreLevel];
  const scoreDelta = score - 91.6;
  $("#scoreDelta").textContent = `${scoreDelta >= 0 ? "+" : ""}${number(scoreDelta)}`;
  $("#scoreDirection").textContent = scoreDelta >= 0 ? "↗" : "↘";
  $("#scoreDirection").className = scoreDelta >= 0 ? "trend-up" : "trend-critical";
  $("#ncCount").textContent = nc;
  $("#inspectionValue").textContent = inspection;
  $("#inspectionProgress").style.width = `${Math.min(100, inspection / 180 * 100)}%`;
  $("#passRate").textContent = `${number(Math.min(99.1, 96.4 * filteredFactor()))}%`;
  $("#inspectionHours").textContent = `${(state.supplier === "prism" ? 55 : 48) + state.extras.hours}h`;
  $("#relatedNcs").textContent = state.supplier === "prism" ? 8 : 5;
  animateScore(score);
}

function renderRecentRecords() {
  const recent = state.records.slice(0, 5);
  $("#recentRecords").innerHTML = recent.length ? recent.map(record => `<span class="record-chip">${record.type.toUpperCase()} · ${record.name}</span>`).join("") : `<span class="record-chip">${state.language === "bg" ? "Все още няма добавени записи" : "No added records yet"}</span>`;
}

function renderAll() { renderSupplierOptions(); renderKpis(); renderFocus(); renderCategories(); renderSuppliers(); renderWorkload(); renderRoles(); renderTasks(); renderRecentRecords(); renderTrend(); updateHero(); }

function translate() {
  const dictionary = translations[state.language];
  $$('[data-i18n]').forEach(node => { const key = node.dataset.i18n; if (dictionary[key]) node.textContent = dictionary[key]; });
  document.documentElement.lang = state.language;
  $("#languageSelect").value = state.language;
  renderProfile();
  updateClock();
  renderAll();
  savePreferences();
}

function showToast(message) { clearTimeout(toastTimer); const toast = $("#toast"); toast.textContent = message; toast.classList.add("is-visible"); toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800); }

function setupFilters() {
  [["#monthFilter", "month"], ["#supplierFilter", "supplier"], ["#statusFilter", "status"]].forEach(([id, key]) => $(id).addEventListener("change", event => { state[key] = event.target.value; renderAll(); showToast(state.language === "bg" ? "Таблото е обновено според филтрите." : "Dashboard updated with your filters."); }));
  $("#resetFilters").addEventListener("click", () => { state.month = "aug"; state.supplier = "all"; state.status = "all"; $("#monthFilter").value = "aug"; $("#supplierFilter").value = "all"; $("#statusFilter").value = "all"; renderAll(); showToast(state.language === "bg" ? "Филтрите са нулирани." : "Filters reset."); });
}

const demoSteps = [
  { label: "01 / KPI PERFORMANCE", title: "Start with the quality pulse.", description: "The system combines the most important KPIs into one visible score. Compare the current number with the target before opening detailed reports.", unit: "SUPPLIER QUALITY · TARGET 95", from: 87, to: 94, visual: "number" },
  { label: "02 / MONTHLY HISTORY", title: "Then see the trend, not one isolated result.", description: "Every month becomes a point in the history. This makes improvement, decline and unusual changes clear for management conversations.", unit: "JAN  •  FEB  •  MAR  •  APR  •  MAY  •  JUN  •  JUL  •  AUG", from: 0, to: 8, visual: "bars" },
  { label: "03 / SUPPLIER PERFORMANCE", title: "Know which supplier needs action.", description: "Scores, recent NCs and status give a quick answer: who performs well, who needs follow-up, and where a corrective action is due.", unit: "PRISM METALS · FOLLOW-UP REQUIRED", from: 87, to: 96, visual: "number" },
  { label: "04 / OWNERSHIP", title: "Make ownership visible across every subprocess.", description: "For Incoming Inspection, Engineering Change or Scrapping, the dashboard shows who is responsible and who provides support.", unit: "RESPONSIBLE  •  SUPPORT", from: 0, to: 3, visual: "roles" },
  { label: "05 / WORKLOAD", title: "Turn hours into a workload picture.", description: "Activity time shows where capacity is going. An increasing inspection workload can be discussed before it causes a bottleneck.", unit: "INCOMING INSPECTION · 27% OF TIME", from: 0, to: 27, visual: "number" },
  { label: "06 / MANAGEMENT INSIGHT", title: "Finish with what needs a decision.", description: "The dashboard turns scattered data into a short management message: what improved, what needs attention, and the next logical action.", unit: "QUALITY INTELLIGENCE → ACTION", from: 0, to: 100, visual: "insight" }
];

function demoVisual(step, value) {
  const visual = $("#demoVisual");
  if (step.visual === "bars") { visual.innerHTML = `<div class="demo-bars">${Array.from({length: 8}, (_, i) => `<i style="height:${18 + i * 8}px;opacity:${i < value ? 1 : .18}"></i>`).join("")}</div><span id="demoUnit">${step.unit}</span>`; return; }
  if (step.visual === "roles") { visual.innerHTML = `<div class="demo-roles">${["INCOMING INSPECTION", "ENGINEERING CHANGE", "SCRAPPING"].slice(0, value).map((name,i) => `<p>${name}<b>${i === 0 ? "D.M." : i === 1 ? "M.Y." : "D.M."}</b></p>`).join("")}</div><span id="demoUnit">${step.unit}</span>`; return; }
  if (step.visual === "insight") { visual.innerHTML = `<div class="demo-insight-checks"><p class="${value > 25 ? "shown" : ""}">✓ Supplier performance improved</p><p class="${value > 50 ? "shown" : ""}">✓ NC volume decreased</p><p class="${value > 75 ? "shown warning" : ""}">↗ Inspection workload increased</p></div><span id="demoUnit">${step.unit}</span>`; return; }
  visual.innerHTML = `<div class="demo-big-value" id="demoBigValue">${Math.round(value)}</div><span id="demoUnit">${step.unit}</span>`;
}

function runDemo() {
  const modal = $("#demoModal"); modal.classList.add("is-visible"); modal.setAttribute("aria-hidden", "false");
  let stepIndex = 0, elapsed = 0; const totalSeconds = 66, stepSeconds = 11; clearInterval(state.demoTimer); clearInterval(state.demoInterval);
  const showStep = () => {
    const step = demoSteps[stepIndex]; $("#demoStepLabel").textContent = `${String(stepIndex + 1).padStart(2,"0")} / 06 • ${step.label}`; $("#demoTitle").textContent = step.title; $("#demoDescription").textContent = step.description;
    const stepStarted = performance.now();
    const animate = now => { const p = Math.min(1, (now - stepStarted) / 7800); const value = step.from + (step.to - step.from) * (1 - Math.pow(1-p, 3)); demoVisual(step, Math.round(value)); if (p < 1 && modal.classList.contains("is-visible")) requestAnimationFrame(animate); }; requestAnimationFrame(animate);
  };
  showStep();
  state.demoTimer = setInterval(() => { elapsed += .1; $("#demoProgress").style.width = `${Math.min(100, elapsed / totalSeconds * 100)}%`; $("#demoTimer").textContent = `${Math.max(0, Math.ceil(totalSeconds - elapsed))} sec`; const next = Math.floor(elapsed / stepSeconds); if (next !== stepIndex && next < demoSteps.length) { stepIndex = next; showStep(); } if (elapsed >= totalSeconds) stopDemo(false); }, 100);
}

function stopDemo(skipped = true) { clearInterval(state.demoTimer); clearInterval(state.demoInterval); const modal = $("#demoModal"); modal.classList.remove("is-visible"); modal.setAttribute("aria-hidden", "true"); $("#demoProgress").style.width = "0"; if (skipped) showToast(state.language === "bg" ? "Демо режимът е спрян." : "Demo mode stopped."); }

function setupDemo() { $("#demoButton").addEventListener("click", runDemo); $("#closeDemo").addEventListener("click", () => stopDemo()); $("#skipDemo").addEventListener("click", () => stopDemo()); $("#demoModal").addEventListener("click", event => { if (event.target === event.currentTarget) stopDemo(); }); document.addEventListener("keydown", event => { if (event.key === "Escape") stopDemo(false); }); }

function openModal(id) { const modal = $(`#${id}`); modal.classList.add("is-visible"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open"); }
function closeModal(id) { const modal = $(`#${id}`); modal.classList.remove("is-visible"); modal.setAttribute("aria-hidden", "true"); if (!$$(".modal-backdrop.is-visible").length) document.body.classList.remove("modal-open"); }

function applyInterfaceScale(value) {
  state.interfaceScale = Number(value); document.documentElement.style.setProperty("--ui-scale", state.interfaceScale / 100); $("#interfaceScale").value = state.interfaceScale; $("#interfaceScaleOutput").textContent = `${state.interfaceScale}%`; savePreferences();
}

function applyFontSize(value) {
  state.fontSize = Number(value); document.documentElement.style.setProperty("--font-scale", state.fontSize / 100); $("#fontSize").value = state.fontSize; $("#fontSizeOutput").textContent = `${state.fontSize}%`; savePreferences();
}

function openProfileModal() {
  const profile = state.profile || { firstName: "", lastName: "", position: state.language === "bg" ? "Мениджър качество" : "Quality manager" };
  $("#firstName").value = profile.firstName || ""; $("#lastName").value = profile.lastName || ""; $("#positionInput").value = profile.position || ""; openModal("profileModal");
}

function updateRecordForm() {
  const type = $("#recordType").value;
  const config = { supplier: ["Supplier name", "Supplier score", 95, 100], task: ["Task title", "Due in days", 1, 60], nc: ["NC description", "Quantity / severity", 1, 50], inspection: ["Material or inspection", "Hours spent", 1, 100], ec: ["Engineering Change title", "Hours spent", 1, 100] }[type];
  $("#recordNameLabel").textContent = config[0]; $("#recordValueLabel").textContent = config[1]; $("#recordValue").value = config[2]; $("#recordValue").max = config[3];
}

function openRecordModal(type = "supplier", supplier = null) {
  state.editingSupplier = supplier || null;
  const typeSelect = $("#recordType"); typeSelect.disabled = Boolean(supplier); typeSelect.value = supplier ? "supplier" : type; updateRecordForm();
  if (supplier) { $("#recordName").value = supplier.name; $("#recordStatus").value = supplier.status; $("#recordValue").value = supplier.score; $("#recordNote").value = ""; $("#recordTitle").textContent = state.language === "bg" ? "Редактирай доставчик" : "Edit supplier"; }
  else { $("#recordForm").reset(); typeSelect.value = type; $("#recordStatus").value = type === "task" ? "warning" : "good"; updateRecordForm(); $("#recordTitle").textContent = state.language === "bg" ? "Добави запис" : "Add a record"; }
  openModal("recordModal"); setTimeout(() => $("#recordName").focus(), 100);
}

function saveRecord(event) {
  event.preventDefault();
  const type = state.editingSupplier ? "supplier" : $("#recordType").value;
  const name = $("#recordName").value.trim(); const status = $("#recordStatus").value; const value = Math.max(0, Number($("#recordValue").value) || 0); const note = $("#recordNote").value.trim();
  if (!name) return;
  const record = { type, name, status, value, note, at: new Date().toISOString() };
  if (type === "supplier") {
    const color = status === "good" ? "#83e2b1" : status === "warning" ? "#f1c86e" : "#ff7873";
    if (state.editingSupplier) Object.assign(state.editingSupplier, { name, score: Math.min(100, value), status, initial: name[0].toUpperCase(), color });
    else if (dashboardData.suppliers.some(item => item.name.toLowerCase() === name.toLowerCase())) { showToast(state.language === "bg" ? "Вече има доставчик с това име." : "A supplier with this name already exists."); return; }
    else dashboardData.suppliers.push({ initial: name[0].toUpperCase(), name, score: Math.min(100, value), ncs: 0, status, color });
  } else if (type === "task") {
    const due = value <= 0 ? (state.language === "bg" ? "Днес" : "Today") : `${state.language === "bg" ? "след" : "in"} ${value} ${state.language === "bg" ? "дни" : "days"}`;
    dashboardData.tasks.unshift({ title: name, sub: note || (state.language === "bg" ? "Нов последващ елемент" : "New follow-up"), due, priority: status === "good" ? "normal" : status === "warning" ? "high" : "critical" });
  } else if (type === "nc") state.extras.nc += Math.max(1, Math.round(value));
  else if (type === "inspection") { state.extras.inspections += 1; state.extras.hours += Math.max(1, Math.round(value)); }
  else if (type === "ec") dashboardData.tasks.unshift({ title: `EC: ${name}`, sub: note || (state.language === "bg" ? "Инженерна промяна" : "Engineering Change"), due: `${value}h`, priority: status === "good" ? "normal" : "high" });
  state.records.unshift(record); state.records = state.records.slice(0, 12); saveWorkspaceData(); renderAll(); closeModal("recordModal"); showToast(state.language === "bg" ? "Записът е добавен и таблото е обновено." : "Record saved and dashboard updated.");
}

function setupModals() {
  $("#settingsButton").addEventListener("click", () => openModal("settingsModal")); $("#openSettingsFromProfile").addEventListener("click", () => { $("#profileMenu").classList.remove("is-visible"); openModal("settingsModal"); });
  $("#profileMore").addEventListener("click", event => { event.stopPropagation(); const menu = $("#profileMenu"); menu.classList.toggle("is-visible"); menu.setAttribute("aria-hidden", String(!menu.classList.contains("is-visible"))); });
  $("#editProfileButton").addEventListener("click", () => { $("#profileMenu").classList.remove("is-visible"); openProfileModal(); });
  $("#quickAddButton").addEventListener("click", () => openRecordModal("supplier")); $("#addSupplierButton").addEventListener("click", () => openRecordModal("supplier")); $("#addTaskButton").addEventListener("click", () => openRecordModal("task")); $$(".quick-action").forEach(button => button.addEventListener("click", () => openRecordModal(button.dataset.recordType)));
  $("#recordType").addEventListener("change", updateRecordForm); $("#recordForm").addEventListener("submit", saveRecord);
  $("#profileForm").addEventListener("submit", event => { event.preventDefault(); state.profile = { firstName: $("#firstName").value.trim(), lastName: $("#lastName").value.trim(), position: $("#positionInput").value.trim() || "Quality manager" }; localStorage.setItem("qi-dashboard-profile", JSON.stringify(state.profile)); renderProfile(); closeModal("profileModal"); showToast(state.language === "bg" ? "Профилът е запазен." : "Profile saved."); });
  $("#clearLocalData").addEventListener("click", () => { dashboardData.suppliers = structuredClone(defaultDashboardData.suppliers); dashboardData.tasks = structuredClone(defaultDashboardData.tasks); state.records = []; state.extras = { nc: 0, inspections: 0, hours: 0 }; localStorage.removeItem("qi-dashboard-data"); state.supplier = "all"; $("#profileMenu").classList.remove("is-visible"); renderAll(); showToast(state.language === "bg" ? "Добавените demo данни са нулирани." : "Added demo data has been reset."); });
  $$('[data-close-modal]').forEach(button => button.addEventListener("click", () => closeModal(button.dataset.closeModal))); $$(".app-modal-backdrop").forEach(backdrop => backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(backdrop.id); }));
  document.addEventListener("click", event => { if (!event.target.closest(".profile")) $("#profileMenu").classList.remove("is-visible"); });
}

function setupNavigation() {
  $("#menuButton").addEventListener("click", () => $(".sidebar").classList.toggle("is-open"));
  const links = $$("a.nav-item[data-section]");
  const setActive = id => links.forEach(link => link.classList.toggle("is-active", link.dataset.section === id));
  links.forEach(item => item.addEventListener("click", () => { setActive(item.dataset.section); $(".sidebar").classList.remove("is-open"); }));
  const observer = new IntersectionObserver(entries => { const current = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0]; if (current) setActive(current.target.id); }, { rootMargin: "-18% 0px -62%", threshold: [.1, .3, .6] });
  ["overview", "quality", "suppliers", "engineering", "workload", "roles", "tasks", "records"].forEach(id => observer.observe($(`#${id}`)));
  $("#themeToggle").addEventListener("click", () => { const list = ["dark", "light", "ocean"]; setTheme(list[(list.indexOf(state.theme) + 1) % list.length]); });
  $("#themeSelect").addEventListener("change", event => setTheme(event.target.value)); $("#languageSelect").addEventListener("change", event => { state.language = event.target.value; translate(); showToast(state.language === "bg" ? "Езикът е сменен на български." : "Language changed to English."); });
}

function setTheme(theme, silent = false) { state.theme = theme; document.body.dataset.theme = theme; $("#themeSelect").value = theme; renderTrend(); savePreferences(); if (!silent) showToast(`${theme === "dark" ? "Dark Career OS" : theme === "light" ? "Light Glass" : "Ocean Glass"} theme`); }

function start() {
  loadSavedWorkspace(); document.body.dataset.theme = state.theme; $("#languageSelect").value = state.language; $("#themeSelect").value = state.theme; applyInterfaceScale(state.interfaceScale); applyFontSize(state.fontSize); setupFilters(); setupDemo(); setupNavigation(); setupModals(); renderProfile(); translate(); renderAll(); updateClock(); setInterval(updateClock, 1000); $("#interfaceScale").addEventListener("input", event => applyInterfaceScale(event.target.value)); $("#fontSize").addEventListener("input", event => applyFontSize(event.target.value)); document.addEventListener("keydown", event => { if (event.key === "Escape") $$(".app-modal-backdrop.is-visible").forEach(modal => closeModal(modal.id)); }); requestAnimationFrame(() => { $("#inspectionProgress").style.width = "93%"; }); if (!state.profile) setTimeout(openProfileModal, 350);
}
start();
