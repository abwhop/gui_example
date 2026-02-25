// ============================================================
// DHTMLX Demo — Task Manager
// ============================================================

let grid, form, toolbar, tree;
let currentProjectFilter = "all";
let currentFilter = "all";
let currentTasks = [...ALL_TASKS];
let selectedTask = null;
let nextId = ALL_TASKS.length + 1;
let currentView = "grid";
let currentSearch = "";

// ── Build HTML skeleton ────────────────────────────────────────
function buildSkeleton() {
    document.getElementById("app").innerHTML = `
        <div class="app-header">
            <div class="logo">
                <div class="logo-icon">✓</div>
                Task Manager
            </div>
            <span class="header-subtitle">DHTMLX Suite Demo</span>
            <div class="header-spacer"></div>
            <div class="header-stats" id="header-stats"></div>
        </div>

        <div class="app-body">
            <!-- Sidebar -->
            <div class="app-sidebar">
                <div class="sidebar-section-title">Проекты</div>
                <div id="tree-container"></div>
            </div>

            <!-- Main -->
            <div class="app-main">
                <div id="toolbar-container"></div>

                <div class="content-area">
                    <div class="grid-panel">
                        <div class="panel-header">
                            <div class="panel-title">
                                Задачи
                                <span class="panel-badge" id="task-count">0</span>
                            </div>
                        </div>
                        <div id="grid-container"></div>
                    </div>

                    <div id="kanban-container" class="kanban-panel" style="display:none"></div>

                    <div class="detail-panel">
                        <div class="panel-header">
                            <div class="panel-title">Детали задачи</div>
                        </div>
                        <div id="detail-body">
                            <div class="detail-empty">
                                <div class="detail-empty-icon">📋</div>
                                <p>Выберите задачу<br>для просмотра деталей</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="app-footer">
            <div class="footer-item">
                <div class="footer-dot" style="background:#2e7d32"></div>
                <span id="footer-done">0 готово</span>
            </div>
            <div class="footer-item">
                <div class="footer-dot" style="background:#e65100"></div>
                <span id="footer-progress">0 в работе</span>
            </div>
            <div class="footer-item">
                <div class="footer-dot" style="background:#1565c0"></div>
                <span id="footer-review">0 на ревью</span>
            </div>
            <div class="footer-item">
                <div class="footer-dot" style="background:#616161"></div>
                <span id="footer-todo">0 ожидают</span>
            </div>
            <div class="footer-item">
                <div class="footer-dot" style="background:#c62828"></div>
                <span id="footer-blocked">0 заблокировано</span>
            </div>
            <div class="header-spacer"></div>
            <span id="footer-total">Всего задач: 0</span>
        </div>

        <div class="toast-notification" id="toast"></div>
    `;
}

// ── Toast notification ─────────────────────────────────────────
function showToast(msg, duration = 2500) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), duration);
}

// ── Header stats ──────────────────────────────────────────────
function updateHeaderStats() {
    const tasks = getFilteredTasks();
    const done  = tasks.filter(t => t.status === "done").length;
    const total = tasks.length;
    const pct   = total ? Math.round(done / total * 100) : 0;

    document.getElementById("header-stats").innerHTML = `
        <div class="header-stat">
            <span class="stat-value">${total}</span>
            <span class="stat-label">Задач</span>
        </div>
        <div class="header-stat">
            <span class="stat-value">${done}</span>
            <span class="stat-label">Готово</span>
        </div>
        <div class="header-stat">
            <span class="stat-value">${pct}%</span>
            <span class="stat-label">Прогресс</span>
        </div>
    `;
}

// ── Footer status counts ──────────────────────────────────────
function updateFooter(tasks) {
    const count = s => tasks.filter(t => t.status === s).length;
    document.getElementById("footer-done").textContent    = `${count("done")} готово`;
    document.getElementById("footer-progress").textContent = `${count("progress")} в работе`;
    document.getElementById("footer-review").textContent   = `${count("review")} на ревью`;
    document.getElementById("footer-todo").textContent     = `${count("todo")} ожидают`;
    document.getElementById("footer-blocked").textContent  = `${count("blocked")} заблокировано`;
    document.getElementById("footer-total").textContent    = `Всего задач: ${tasks.length}`;
    document.getElementById("task-count").textContent      = tasks.length;
}

// ── Tree ──────────────────────────────────────────────────────
function initTree() {
    tree = new dhx.Tree("tree-container", {
        css: "dhx_widget--bordered",
    });
    tree.data.parse(PROJECTS_TREE);

    tree.events.on("itemClick", (id) => {
        currentProjectFilter = id;
        currentFilter = "all";
        refreshGrid();
        updateToolbarFilter();
        updateHeaderStats();
    });
}

// ── Toolbar ───────────────────────────────────────────────────
function initToolbar() {
    toolbar = new dhx.Toolbar("toolbar-container", {
        css: "dhx_widget--bordered"
    });

    toolbar.data.parse([
        { type: "button", id: "add",    icon: "dxi dxi-plus",   text: "Новая задача",  css: "dhx_toolbar-button--primary" },
        { type: "button", id: "delete", icon: "dxi dxi-delete", text: "Удалить",       disabled: true },
        { type: "separator" },
        { type: "button", id: "filter-all",      text: "Все",           group: "filter", active: true },
        { type: "button", id: "filter-progress", text: "В работе",      group: "filter" },
        { type: "button", id: "filter-review",   text: "На ревью",      group: "filter" },
        { type: "button", id: "filter-todo",     text: "Ожидают",       group: "filter" },
        { type: "button", id: "filter-blocked",  text: "Заблокированы", group: "filter" },
        { type: "button", id: "filter-done",     text: "Готово",        group: "filter" },
        { type: "separator" },
        { type: "spacer" },
        { type: "input", id: "search", placeholder: "Поиск задач...", width: 200 },
        { type: "separator" },
        { type: "button", id: "view-grid",   icon: "dxi dxi-view-list", active: true, group: "view" },
        { type: "button", id: "view-kanban", icon: "dxi dxi-apps",                    group: "view" },
    ]);

    toolbar.events.on("click", (id) => {
        if (id === "add")    openNewTaskForm();
        if (id === "delete") deleteSelected();
        if (id.startsWith("filter-")) {
            currentFilter = id.replace("filter-", "");
            refreshGrid();
            updateHeaderStats();
        }
        if (id === "view-grid")   switchView("grid");
        if (id === "view-kanban") switchView("kanban");
    });

    toolbar.events.on("inputChange", (id, value) => {
        if (id === "search") { currentSearch = value; applySearch(value); }
    });
}

function updateToolbarFilter() {
    toolbar.enable("filter-all");
    toolbar.setState({ "filter-all": { active: true } });
}

// ── Grid ──────────────────────────────────────────────────────
function initGrid() {
    grid = new dhx.Grid("grid-container", {
        columns: [
            {
                id: "title", header: [{ text: "Название задачи" }],
                width: 260, resizable: true,
            },
            {
                id: "status", header: [{ text: "Статус" }],
                width: 140, resizable: true, htmlEnable: true,
                template: (val) => {
                    const cls = `status-${val}`;
                    return `<span class="status-badge ${cls}">${STATUS_LABELS[val] || val}</span>`;
                }
            },
            {
                id: "priority", header: [{ text: "Приоритет" }],
                width: 110, resizable: true, htmlEnable: true,
                template: (val) => {
                    const cls = `priority-${val}`;
                    return `<span class="priority-badge ${cls}">${PRIORITY_LABELS[val] || val}</span>`;
                }
            },
            {
                id: "assignee", header: [{ text: "Исполнитель" }],
                width: 160, resizable: true,
            },
            {
                id: "progress", header: [{ text: "Прогресс" }],
                width: 110, resizable: true, htmlEnable: true,
                template: (val) => {
                    const color = val >= 100 ? "#2e7d32" : val >= 50 ? "#1565c0" : "#e65100";
                    return `
                        <div style="display:flex;align-items:center;gap:8px;padding:6px 0">
                            <div style="flex:1;height:6px;background:#eee;border-radius:3px;overflow:hidden">
                                <div style="width:${val}%;height:100%;background:${color};border-radius:3px;transition:width .3s"></div>
                            </div>
                            <span style="font-size:11px;color:#666;min-width:28px">${val}%</span>
                        </div>`;
                }
            },
            {
                id: "dueDate", header: [{ text: "Срок" }],
                width: 110, resizable: true, htmlEnable: true,
                template: (val) => {
                    if (!val) return "—";
                    const d = new Date(val);
                    const now = new Date();
                    const overdue = d < now;
                    const color = overdue ? "#c62828" : "#333";
                    return `<span style="color:${color}">${d.toLocaleDateString("ru-RU")}</span>`;
                }
            },
            {
                id: "tags", header: [{ text: "Теги" }],
                width: 160, resizable: true, htmlEnable: true,
                template: (val) => {
                    if (!val) return "";
                    return val.split(",").map(t =>
                        `<span style="background:#e8f0fe;color:#1a73e8;font-size:11px;padding:1px 6px;border-radius:10px;margin:1px;display:inline-block">${t.trim()}</span>`
                    ).join("");
                }
            },
        ],
        selection: "row",
        sortable: true,
        resizable: true,
        autoWidth: false,
        css: "dhx_widget--bordered",
    });

    grid.events.on("cellClick", (row) => {
        if (row) {
            selectedTask = row;
            openEditForm(row);
            toolbar.enable("delete");
        }
    });

    refreshGrid();
}

// ── Get filtered tasks ─────────────────────────────────────────
function getFilteredTasks() {
    let tasks = [...ALL_TASKS];

    // Project filter
    if (currentProjectFilter !== "all") {
        const isParent = t => t.project.startsWith(currentProjectFilter);
        tasks = tasks.filter(isParent);
    }

    // Status filter
    if (currentFilter !== "all") {
        tasks = tasks.filter(t => t.status === currentFilter);
    }

    return tasks;
}

// ── Refresh grid data ─────────────────────────────────────────
function refreshGrid() {
    currentTasks = getFilteredTasks();
    grid.data.removeAll();
    grid.data.parse(currentTasks);
    updateFooter(currentTasks);
    selectedTask = null;
    clearDetailPanel();
    toolbar.disable("delete");
    if (currentView === "kanban") renderKanban();
}

function applySearch(query) {
    currentSearch = query;
    const q = query.toLowerCase().trim();
    const base = getFilteredTasks();
    const filtered = q
        ? base.filter(t =>
            t.title.toLowerCase().includes(q) ||
            t.assignee.toLowerCase().includes(q) ||
            (t.tags || "").toLowerCase().includes(q)
          )
        : base;
    currentTasks = filtered;
    grid.data.removeAll();
    grid.data.parse(filtered);
    updateFooter(filtered);
    if (currentView === "kanban") renderKanban();
}

// ── Detail / Form panel ───────────────────────────────────────
function clearDetailPanel() {
    document.getElementById("detail-body").innerHTML = `
        <div class="detail-empty">
            <div class="detail-empty-icon">📋</div>
            <p>Выберите задачу<br>для просмотра деталей</p>
        </div>`;
    if (form) { form.destructor(); form = null; }
}

function buildFormContainer() {
    const detailBody = document.getElementById("detail-body");
    detailBody.innerHTML = `<div id="form-container"></div>`;
}

function getFormConfig(task) {
    return [
        {
            type: "fieldset",
            label: task ? "Редактирование задачи" : "Новая задача",
            rows: [
                {
                    type: "input",
                    name: "title",
                    label: "Название",
                    required: true,
                    placeholder: "Введите название задачи",
                    value: task ? task.title : ""
                },
                {
                    type: "select",
                    name: "status",
                    label: "Статус",
                    value: task ? task.status : "todo",
                    options: Object.entries(STATUS_LABELS).map(([k,v]) => ({ value: k, content: v }))
                },
                {
                    type: "select",
                    name: "priority",
                    label: "Приоритет",
                    value: task ? task.priority : "medium",
                    options: Object.entries(PRIORITY_LABELS).map(([k,v]) => ({ value: k, content: v }))
                },
                {
                    type: "select",
                    name: "assignee",
                    label: "Исполнитель",
                    value: task ? task.assignee : TEAM_MEMBERS[0],
                    options: TEAM_MEMBERS.map(m => ({ value: m, content: m }))
                },
                {
                    type: "input",
                    inputType: "number",
                    name: "progress",
                    label: "Прогресс (%)",
                    min: 0,
                    max: 100,
                    value: task ? String(task.progress) : "0"
                },
                {
                    type: "datepicker",
                    name: "dueDate",
                    label: "Срок выполнения",
                    dateFormat: "%Y-%m-%d",
                    value: task ? task.dueDate : ""
                },
                {
                    type: "input",
                    name: "tags",
                    label: "Теги (через запятую)",
                    placeholder: "Frontend, UI, ...",
                    value: task ? task.tags : ""
                },
                {
                    cols: [
                        {
                            type: "button",
                            name: "save-btn",
                            text: task ? "Сохранить" : "Создать",
                            color: "primary",
                        },
                        {
                            type: "button",
                            name: "cancel-btn",
                            text: "Отмена",
                            css: "form-cancel-right",
                        }
                    ]
                }
            ]
        }
    ];
}

function openEditForm(task) {
    if (form) { form.destructor(); form = null; }
    buildFormContainer();

    form = new dhx.Form("form-container", {
        padding: "16px",
        rows: getFormConfig(task)
    });

    form.events.on("click", (name) => {
        if (name === "save-btn") {
            if (form.validate()) saveTask(task);
        }
        if (name === "cancel-btn") {
            clearDetailPanel();
            toolbar.disable("delete");
        }
    });
}

function openNewTaskForm() {
    selectedTask = null;
    toolbar.disable("delete");

    if (form) { form.destructor(); form = null; }
    buildFormContainer();

    form = new dhx.Form("form-container", {
        padding: "16px",
        rows: getFormConfig(null)
    });

    form.events.on("click", (name) => {
        if (name === "save-btn") {
            if (form.validate()) saveTask(null);
        }
        if (name === "cancel-btn") {
            clearDetailPanel();
        }
    });
}

function saveTask(existingTask) {
    const values = form.getValue();

    // Determine target project from current selection in tree
    let targetProject = currentProjectFilter === "all" ? "proj-1-1" : currentProjectFilter;
    const projectTask = ALL_TASKS.find(t => t.project === targetProject);
    const projectName = projectTask ? projectTask.projectName : targetProject;

    if (existingTask) {
        // Update existing
        const idx = ALL_TASKS.findIndex(t => t.id === existingTask.id);
        if (idx !== -1) {
            ALL_TASKS[idx] = {
                ...ALL_TASKS[idx],
                title:    values.title,
                status:   values.status,
                priority: values.priority,
                assignee: values.assignee,
                progress: parseInt(values.progress) || 0,
                dueDate:  values.dueDate || "",
                tags:     values.tags || ""
            };
        }
        showToast(`✓ Задача "${values.title}" обновлена`);
    } else {
        // Create new
        const newTask = {
            id:          nextId++,
            project:     targetProject,
            projectName: projectName,
            title:       values.title,
            status:      values.status,
            priority:    values.priority,
            assignee:    values.assignee,
            progress:    parseInt(values.progress) || 0,
            dueDate:     values.dueDate || "",
            tags:        values.tags || ""
        };
        ALL_TASKS.push(newTask);
        showToast(`✓ Задача "${values.title}" создана`);
    }

    clearDetailPanel();
    refreshGrid();
    updateHeaderStats();
}

function deleteSelected() {
    if (!selectedTask) return;
    const idx = ALL_TASKS.findIndex(t => t.id === selectedTask.id);
    if (idx !== -1) {
        const title = ALL_TASKS[idx].title;
        ALL_TASKS.splice(idx, 1);
        showToast(`Задача "${title}" удалена`);
    }
    selectedTask = null;
    clearDetailPanel();
    refreshGrid();
    updateHeaderStats();
    toolbar.disable("delete");
}

// ── Kanban ────────────────────────────────────────────────────
const KANBAN_COLUMNS = [
    { id: "todo",     label: "Ожидают",      color: "#616161" },
    { id: "progress", label: "В работе",      color: "#e65100" },
    { id: "review",   label: "На ревью",      color: "#1565c0" },
    { id: "blocked",  label: "Заблокировано", color: "#c62828" },
    { id: "done",     label: "Готово",        color: "#2e7d32" },
];

const AVATAR_COLORS = ["#1a73e8","#e65100","#2e7d32","#c62828","#6a1b9a","#00838f","#558b2f","#d84315"];
let kanbanGroupBy = "none";

function assigneeColor(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffff;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

function buildKanbanCard(task) {
    const progress = task.progress || 0;
    const pColor = progress >= 100 ? "#2e7d32" : progress >= 50 ? "#1565c0" : "#e65100";
    const dueDate = task.dueDate ? new Date(task.dueDate) : null;
    const overdue = dueDate && dueDate < new Date();
    const dateStr = dueDate ? dueDate.toLocaleDateString("ru-RU") : "";
    return `
        <div class="kanban-card" draggable="true" data-id="${task.id}">
            <div class="kanban-card-title">${task.title}</div>
            <div class="kanban-card-progress">
                <div class="kanban-progress-bar">
                    <div class="kanban-progress-fill" style="width:${progress}%;background:${pColor}"></div>
                </div>
                <span class="kanban-progress-label">${progress}%</span>
            </div>
            <div class="kanban-card-footer">
                <span class="priority-badge priority-${task.priority}">${PRIORITY_LABELS[task.priority] || task.priority}</span>
                <span class="kanban-assignee">${task.assignee}</span>
                ${dateStr ? `<span class="kanban-date${overdue ? " kanban-date--overdue" : ""}">${dateStr}</span>` : ""}
            </div>
        </div>`;
}

function buildKanbanStandard(tasks) {
    const cols = KANBAN_COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.id);
        return `
            <div class="kanban-column">
                <div class="kanban-col-header" style="border-top-color:${col.color}">
                    <span class="kanban-col-title">${col.label}</span>
                    <span class="kanban-col-count">${colTasks.length}</span>
                </div>
                <div class="kanban-col-body kanban-drop-zone" data-status="${col.id}">
                    ${colTasks.map(buildKanbanCard).join("")}
                </div>
            </div>`;
    }).join("");
    return `<div class="kanban-board">${cols}</div>`;
}

function buildKanbanSwimlanes(tasks) {
    const assignees = [...new Set(tasks.map(t => t.assignee))].sort();

    const headerRow = `
        <div class="kanban-swimlane-corner"></div>
        ${KANBAN_COLUMNS.map(col => {
            const count = tasks.filter(t => t.status === col.id).length;
            return `
                <div class="kanban-col-header ksw-col-hdr" style="border-top-color:${col.color}">
                    <span class="kanban-col-title">${col.label}</span>
                    <span class="kanban-col-count">${count}</span>
                </div>`;
        }).join("")}`;

    const rows = assignees.map(assignee => {
        const color = assigneeColor(assignee);
        const initials = assignee.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
        const label = `
            <div class="kanban-swimlane-label">
                <span class="ksw-avatar" style="background:${color}">${initials}</span>
                <span class="ksw-name">${assignee}</span>
            </div>`;
        const cells = KANBAN_COLUMNS.map(col => {
            const cellTasks = tasks.filter(t => t.assignee === assignee && t.status === col.id);
            return `
                <div class="kanban-swimlane-cell kanban-drop-zone" data-status="${col.id}">
                    ${cellTasks.map(buildKanbanCard).join("")}
                </div>`;
        }).join("");
        return label + cells;
    }).join("");

    return `<div class="kanban-swimlane-grid">${headerRow}${rows}</div>`;
}

function switchView(view) {
    currentView = view;
    document.querySelector(".grid-panel").style.display        = view === "grid"   ? "flex" : "none";
    document.getElementById("kanban-container").style.display  = view === "kanban" ? "flex" : "none";
    if (view === "kanban") renderKanban();
}

function renderKanban() {
    const container = document.getElementById("kanban-container");
    if (!container) return;

    // Kanban shows all status columns — only project filter applies (not status filter)
    let tasks = [...ALL_TASKS];
    if (currentProjectFilter !== "all") {
        tasks = tasks.filter(t => t.project.startsWith(currentProjectFilter));
    }
    const q = currentSearch.toLowerCase().trim();
    if (q) {
        tasks = tasks.filter(t =>
            t.title.toLowerCase().includes(q) ||
            t.assignee.toLowerCase().includes(q) ||
            (t.tags || "").toLowerCase().includes(q)
        );
    }

    const topbarHtml = `
        <div class="kanban-topbar">
            <span class="kanban-topbar-label">Группировка:</span>
            <button class="kanban-group-btn${kanbanGroupBy === "none" ? " active" : ""}" data-group="none">Нет</button>
            <button class="kanban-group-btn${kanbanGroupBy === "assignee" ? " active" : ""}" data-group="assignee">По исполнителю</button>
        </div>`;

    const boardHtml = kanbanGroupBy === "assignee"
        ? buildKanbanSwimlanes(tasks)
        : buildKanbanStandard(tasks);

    container.innerHTML = topbarHtml + boardHtml;

    container.querySelectorAll(".kanban-group-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            kanbanGroupBy = btn.dataset.group;
            renderKanban();
        });
    });

    container.querySelectorAll(".kanban-card").forEach(card => {
        card.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", card.dataset.id);
            // Defer class addition so the drag ghost captures the un-dimmed card
            setTimeout(() => card.classList.add("kanban-card--dragging"), 0);
        });
        card.addEventListener("dragend", () => {
            card.classList.remove("kanban-card--dragging");
        });
        // Allow dropping onto existing cards (event bubbles up to the drop zone)
        card.addEventListener("dragover", (e) => { e.preventDefault(); });
        card.addEventListener("click", () => {
            const taskId = parseInt(card.dataset.id);
            const task = ALL_TASKS.find(t => t.id === taskId);
            if (task) {
                selectedTask = task;
                openEditForm(task);
                toolbar.enable("delete");
            }
        });
    });

    container.querySelectorAll(".kanban-drop-zone").forEach(zone => {
        zone.addEventListener("dragover", (e) => {
            e.preventDefault();
            zone.classList.add("kanban-col-body--over");
        });
        // Only remove hover class when cursor truly leaves the zone (not into a child card)
        zone.addEventListener("dragleave", (e) => {
            if (!zone.contains(e.relatedTarget)) {
                zone.classList.remove("kanban-col-body--over");
            }
        });
        zone.addEventListener("drop", (e) => {
            e.preventDefault();
            zone.classList.remove("kanban-col-body--over");
            const taskId = parseInt(e.dataTransfer.getData("text/plain"));
            const task = ALL_TASKS.find(t => t.id === taskId);
            if (task && task.status !== zone.dataset.status) {
                task.status = zone.dataset.status;
                renderKanban();
                updateHeaderStats();
                updateFooter(getFilteredTasks());
            }
        });
    });
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    buildSkeleton();
    initTree();
    initToolbar();
    initGrid();
    updateHeaderStats();
});
