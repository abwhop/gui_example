// ============================================================
// Sample data for DHTMLX Demo — Task Manager
// ============================================================

const PROJECTS_TREE = [
    {
        id: "all",
        value: "Все проекты",
        icon: "dxi dxi-folder",
        opened: true,
        items: [
            {
                id: "proj-1",
                value: "Редизайн сайта",
                icon: "dxi dxi-folder",
                opened: true,
                items: [
                    { id: "proj-1-1", value: "Главная страница",   icon: "dxi dxi-file-text" },
                    { id: "proj-1-2", value: "Личный кабинет",     icon: "dxi dxi-file-text" },
                    { id: "proj-1-3", value: "Мобильная версия",   icon: "dxi dxi-file-text" },
                ]
            },
            {
                id: "proj-2",
                value: "Мобильное приложение",
                icon: "dxi dxi-folder",
                items: [
                    { id: "proj-2-1", value: "iOS",     icon: "dxi dxi-file-text" },
                    { id: "proj-2-2", value: "Android", icon: "dxi dxi-file-text" },
                ]
            },
            {
                id: "proj-3",
                value: "Backend API",
                icon: "dxi dxi-folder",
                items: [
                    { id: "proj-3-1", value: "REST API v2",   icon: "dxi dxi-file-text" },
                    { id: "proj-3-2", value: "Авторизация",   icon: "dxi dxi-file-text" },
                    { id: "proj-3-3", value: "Уведомления",   icon: "dxi dxi-file-text" },
                ]
            },
            {
                id: "proj-4",
                value: "DevOps",
                icon: "dxi dxi-folder",
                items: [
                    { id: "proj-4-1", value: "CI/CD Pipeline", icon: "dxi dxi-file-text" },
                    { id: "proj-4-2", value: "Мониторинг",     icon: "dxi dxi-file-text" },
                ]
            }
        ]
    }
];

const ALL_TASKS = [
    // Редизайн — Главная страница
    {
        id: 1, project: "proj-1-1", projectName: "Главная страница",
        title: "Прототип главной страницы",
        assignee: "Анна Соколова", priority: "high", status: "done",
        dueDate: "2026-01-15", progress: 100,
        tags: "UI, Design"
    },
    {
        id: 2, project: "proj-1-1", projectName: "Главная страница",
        title: "Вёрстка hero-секции",
        assignee: "Дмитрий Волков", priority: "high", status: "done",
        dueDate: "2026-01-20", progress: 100,
        tags: "Frontend, HTML"
    },
    {
        id: 3, project: "proj-1-1", projectName: "Главная страница",
        title: "Анимации и интерактивность",
        assignee: "Дмитрий Волков", priority: "medium", status: "progress",
        dueDate: "2026-02-10", progress: 60,
        tags: "Frontend, JS"
    },
    {
        id: 4, project: "proj-1-1", projectName: "Главная страница",
        title: "Адаптация под планшеты",
        assignee: "Мария Иванова", priority: "medium", status: "review",
        dueDate: "2026-02-15", progress: 85,
        tags: "Responsive"
    },
    // Редизайн — Личный кабинет
    {
        id: 5, project: "proj-1-2", projectName: "Личный кабинет",
        title: "Макеты страниц кабинета",
        assignee: "Анна Соколова", priority: "high", status: "done",
        dueDate: "2026-01-25", progress: 100,
        tags: "UI, Design"
    },
    {
        id: 6, project: "proj-1-2", projectName: "Личный кабинет",
        title: "Интеграция с профилем пользователя",
        assignee: "Сергей Петров", priority: "high", status: "progress",
        dueDate: "2026-02-20", progress: 45,
        tags: "Frontend, API"
    },
    {
        id: 7, project: "proj-1-2", projectName: "Личный кабинет",
        title: "История заказов",
        assignee: "Мария Иванова", priority: "medium", status: "todo",
        dueDate: "2026-03-01", progress: 0,
        tags: "Frontend"
    },
    // Редизайн — Мобильная версия
    {
        id: 8, project: "proj-1-3", projectName: "Мобильная версия",
        title: "Адаптивная вёрстка",
        assignee: "Дмитрий Волков", priority: "high", status: "progress",
        dueDate: "2026-02-25", progress: 55,
        tags: "Responsive, CSS"
    },
    {
        id: 9, project: "proj-1-3", projectName: "Мобильная версия",
        title: "Touch-жесты",
        assignee: "Дмитрий Волков", priority: "low", status: "todo",
        dueDate: "2026-03-10", progress: 0,
        tags: "JS, UX"
    },
    // Мобильное приложение — iOS
    {
        id: 10, project: "proj-2-1", projectName: "iOS",
        title: "Настройка проекта Xcode",
        assignee: "Алексей Кузнецов", priority: "high", status: "done",
        dueDate: "2026-01-10", progress: 100,
        tags: "iOS, Setup"
    },
    {
        id: 11, project: "proj-2-1", projectName: "iOS",
        title: "Экраны аутентификации",
        assignee: "Алексей Кузнецов", priority: "high", status: "progress",
        dueDate: "2026-02-18", progress: 70,
        tags: "iOS, Swift"
    },
    {
        id: 12, project: "proj-2-1", projectName: "iOS",
        title: "Push-уведомления",
        assignee: "Алексей Кузнецов", priority: "medium", status: "blocked",
        dueDate: "2026-02-28", progress: 20,
        tags: "iOS, Notifications"
    },
    // Мобильное приложение — Android
    {
        id: 13, project: "proj-2-2", projectName: "Android",
        title: "Настройка Android Studio",
        assignee: "Ольга Николаева", priority: "high", status: "done",
        dueDate: "2026-01-12", progress: 100,
        tags: "Android, Setup"
    },
    {
        id: 14, project: "proj-2-2", projectName: "Android",
        title: "Главный экран приложения",
        assignee: "Ольга Николаева", priority: "high", status: "progress",
        dueDate: "2026-02-22", progress: 50,
        tags: "Android, Kotlin"
    },
    // Backend — REST API v2
    {
        id: 15, project: "proj-3-1", projectName: "REST API v2",
        title: "Проектирование схемы API",
        assignee: "Сергей Петров", priority: "high", status: "done",
        dueDate: "2026-01-18", progress: 100,
        tags: "Backend, Design"
    },
    {
        id: 16, project: "proj-3-1", projectName: "REST API v2",
        title: "Эндпоинты продуктов",
        assignee: "Сергей Петров", priority: "high", status: "progress",
        dueDate: "2026-02-20", progress: 65,
        tags: "Backend, Node.js"
    },
    {
        id: 17, project: "proj-3-1", projectName: "REST API v2",
        title: "Документация Swagger",
        assignee: "Мария Иванова", priority: "medium", status: "todo",
        dueDate: "2026-03-05", progress: 0,
        tags: "Docs"
    },
    // Backend — Авторизация
    {
        id: 18, project: "proj-3-2", projectName: "Авторизация",
        title: "JWT-токены",
        assignee: "Сергей Петров", priority: "high", status: "done",
        dueDate: "2026-01-22", progress: 100,
        tags: "Security, Backend"
    },
    {
        id: 19, project: "proj-3-2", projectName: "Авторизация",
        title: "OAuth 2.0 (Google, VK)",
        assignee: "Алексей Кузнецов", priority: "medium", status: "progress",
        dueDate: "2026-02-26", progress: 35,
        tags: "OAuth, Backend"
    },
    // Backend — Уведомления
    {
        id: 20, project: "proj-3-3", projectName: "Уведомления",
        title: "Email-уведомления",
        assignee: "Сергей Петров", priority: "medium", status: "review",
        dueDate: "2026-02-19", progress: 90,
        tags: "Email, Backend"
    },
    // DevOps
    {
        id: 21, project: "proj-4-1", projectName: "CI/CD Pipeline",
        title: "GitHub Actions для backend",
        assignee: "Ольга Николаева", priority: "high", status: "done",
        dueDate: "2026-01-28", progress: 100,
        tags: "DevOps, CI/CD"
    },
    {
        id: 22, project: "proj-4-1", projectName: "CI/CD Pipeline",
        title: "Docker-контейнеризация",
        assignee: "Ольга Николаева", priority: "high", status: "progress",
        dueDate: "2026-02-24", progress: 75,
        tags: "DevOps, Docker"
    },
    {
        id: 23, project: "proj-4-2", projectName: "Мониторинг",
        title: "Настройка Grafana",
        assignee: "Алексей Кузнецов", priority: "medium", status: "todo",
        dueDate: "2026-03-15", progress: 0,
        tags: "Monitoring"
    },
    {
        id: 24, project: "proj-4-2", projectName: "Мониторинг",
        title: "Алерты и дашборды",
        assignee: "Алексей Кузнецов", priority: "low", status: "todo",
        dueDate: "2026-03-20", progress: 0,
        tags: "Monitoring, Grafana"
    },
];

const STATUS_LABELS = {
    done:     "Готово",
    progress: "В работе",
    review:   "На ревью",
    todo:     "Ожидает",
    blocked:  "Заблокировано"
};

const PRIORITY_LABELS = {
    high:   "Высокий",
    medium: "Средний",
    low:    "Низкий"
};

const TEAM_MEMBERS = [
    "Анна Соколова",
    "Дмитрий Волков",
    "Мария Иванова",
    "Сергей Петров",
    "Алексей Кузнецов",
    "Ольга Николаева"
];
