import type { Task } from '@/domain/entities/Task'
import type { Project } from '@/domain/entities/Project'
import type { TeamMember } from '@/domain/entities/TeamMember'

export const INITIAL_TASKS: Task[] = [
  // Редизайн — Главная страница
  { id: 1,  projectId: 'proj-1-1', projectName: 'Главная страница',  title: 'Прототип главной страницы',       assignee: 'Анна Соколова',     priority: 'high',   status: 'done',     dueDate: '2026-01-15', progress: 100, tags: 'UI, Design' },
  { id: 2,  projectId: 'proj-1-1', projectName: 'Главная страница',  title: 'Вёрстка hero-секции',             assignee: 'Дмитрий Волков',    priority: 'high',   status: 'done',     dueDate: '2026-01-20', progress: 100, tags: 'Frontend, HTML' },
  { id: 3,  projectId: 'proj-1-1', projectName: 'Главная страница',  title: 'Анимации и интерактивность',      assignee: 'Дмитрий Волков',    priority: 'medium', status: 'progress', dueDate: '2026-02-10', progress: 60,  tags: 'Frontend, JS' },
  { id: 4,  projectId: 'proj-1-1', projectName: 'Главная страница',  title: 'Адаптация под планшеты',          assignee: 'Мария Иванова',     priority: 'medium', status: 'review',   dueDate: '2026-02-15', progress: 85,  tags: 'Responsive' },
  // Редизайн — Личный кабинет
  { id: 5,  projectId: 'proj-1-2', projectName: 'Личный кабинет',    title: 'Макеты страниц кабинета',         assignee: 'Анна Соколова',     priority: 'high',   status: 'done',     dueDate: '2026-01-25', progress: 100, tags: 'UI, Design' },
  { id: 6,  projectId: 'proj-1-2', projectName: 'Личный кабинет',    title: 'Интеграция с профилем пользователя', assignee: 'Сергей Петров',  priority: 'high',   status: 'progress', dueDate: '2026-02-20', progress: 45,  tags: 'Frontend, API' },
  { id: 7,  projectId: 'proj-1-2', projectName: 'Личный кабинет',    title: 'История заказов',                 assignee: 'Мария Иванова',     priority: 'medium', status: 'todo',     dueDate: '2026-03-01', progress: 0,   tags: 'Frontend' },
  // Редизайн — Мобильная версия
  { id: 8,  projectId: 'proj-1-3', projectName: 'Мобильная версия',  title: 'Адаптивная вёрстка',              assignee: 'Дмитрий Волков',    priority: 'high',   status: 'progress', dueDate: '2026-02-25', progress: 55,  tags: 'Responsive, CSS' },
  { id: 9,  projectId: 'proj-1-3', projectName: 'Мобильная версия',  title: 'Touch-жесты',                    assignee: 'Дмитрий Волков',    priority: 'low',    status: 'todo',     dueDate: '2026-03-10', progress: 0,   tags: 'JS, UX' },
  // Мобильное приложение — iOS
  { id: 10, projectId: 'proj-2-1', projectName: 'iOS',               title: 'Настройка проекта Xcode',         assignee: 'Алексей Кузнецов',  priority: 'high',   status: 'done',     dueDate: '2026-01-10', progress: 100, tags: 'iOS, Setup' },
  { id: 11, projectId: 'proj-2-1', projectName: 'iOS',               title: 'Экраны аутентификации',           assignee: 'Алексей Кузнецов',  priority: 'high',   status: 'progress', dueDate: '2026-02-18', progress: 70,  tags: 'iOS, Swift' },
  { id: 12, projectId: 'proj-2-1', projectName: 'iOS',               title: 'Push-уведомления',               assignee: 'Алексей Кузнецов',  priority: 'medium', status: 'blocked',  dueDate: '2026-02-28', progress: 20,  tags: 'iOS, Notifications' },
  // Мобильное приложение — Android
  { id: 13, projectId: 'proj-2-2', projectName: 'Android',           title: 'Настройка Android Studio',       assignee: 'Ольга Николаева',   priority: 'high',   status: 'done',     dueDate: '2026-01-12', progress: 100, tags: 'Android, Setup' },
  { id: 14, projectId: 'proj-2-2', projectName: 'Android',           title: 'Главный экран приложения',       assignee: 'Ольга Николаева',   priority: 'high',   status: 'progress', dueDate: '2026-02-22', progress: 50,  tags: 'Android, Kotlin' },
  // Backend — REST API v2
  { id: 15, projectId: 'proj-3-1', projectName: 'REST API v2',       title: 'Проектирование схемы API',        assignee: 'Сергей Петров',     priority: 'high',   status: 'done',     dueDate: '2026-01-18', progress: 100, tags: 'Backend, Design' },
  { id: 16, projectId: 'proj-3-1', projectName: 'REST API v2',       title: 'Эндпоинты продуктов',            assignee: 'Сергей Петров',     priority: 'high',   status: 'progress', dueDate: '2026-02-20', progress: 65,  tags: 'Backend, Node.js' },
  { id: 17, projectId: 'proj-3-1', projectName: 'REST API v2',       title: 'Документация Swagger',           assignee: 'Мария Иванова',     priority: 'medium', status: 'todo',     dueDate: '2026-03-05', progress: 0,   tags: 'Docs' },
  // Backend — Авторизация
  { id: 18, projectId: 'proj-3-2', projectName: 'Авторизация',       title: 'JWT-токены',                     assignee: 'Сергей Петров',     priority: 'high',   status: 'done',     dueDate: '2026-01-22', progress: 100, tags: 'Security, Backend' },
  { id: 19, projectId: 'proj-3-2', projectName: 'Авторизация',       title: 'OAuth 2.0 (Google, VK)',         assignee: 'Алексей Кузнецов',  priority: 'medium', status: 'progress', dueDate: '2026-02-26', progress: 35,  tags: 'OAuth, Backend' },
  // Backend — Уведомления
  { id: 20, projectId: 'proj-3-3', projectName: 'Уведомления',       title: 'Email-уведомления',              assignee: 'Сергей Петров',     priority: 'medium', status: 'review',   dueDate: '2026-02-19', progress: 90,  tags: 'Email, Backend' },
  // DevOps
  { id: 21, projectId: 'proj-4-1', projectName: 'CI/CD Pipeline',    title: 'GitHub Actions для backend',     assignee: 'Ольга Николаева',   priority: 'high',   status: 'done',     dueDate: '2026-01-28', progress: 100, tags: 'DevOps, CI/CD' },
  { id: 22, projectId: 'proj-4-1', projectName: 'CI/CD Pipeline',    title: 'Docker-контейнеризация',         assignee: 'Ольга Николаева',   priority: 'high',   status: 'progress', dueDate: '2026-02-24', progress: 75,  tags: 'DevOps, Docker' },
  { id: 23, projectId: 'proj-4-2', projectName: 'Мониторинг',        title: 'Настройка Grafana',              assignee: 'Алексей Кузнецов',  priority: 'medium', status: 'todo',     dueDate: '2026-03-15', progress: 0,   tags: 'Monitoring' },
  { id: 24, projectId: 'proj-4-2', projectName: 'Мониторинг',        title: 'Алерты и дашборды',              assignee: 'Алексей Кузнецов',  priority: 'low',    status: 'todo',     dueDate: '2026-03-20', progress: 0,   tags: 'Monitoring, Grafana' },
]

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'all',
    label: 'Все проекты',
    children: [
      {
        id: 'proj-1',
        label: 'Редизайн сайта',
        children: [
          { id: 'proj-1-1', label: 'Главная страница' },
          { id: 'proj-1-2', label: 'Личный кабинет' },
          { id: 'proj-1-3', label: 'Мобильная версия' },
        ],
      },
      {
        id: 'proj-2',
        label: 'Мобильное приложение',
        children: [
          { id: 'proj-2-1', label: 'iOS' },
          { id: 'proj-2-2', label: 'Android' },
        ],
      },
      {
        id: 'proj-3',
        label: 'Backend API',
        children: [
          { id: 'proj-3-1', label: 'REST API v2' },
          { id: 'proj-3-2', label: 'Авторизация' },
          { id: 'proj-3-3', label: 'Уведомления' },
        ],
      },
      {
        id: 'proj-4',
        label: 'DevOps',
        children: [
          { id: 'proj-4-1', label: 'CI/CD Pipeline' },
          { id: 'proj-4-2', label: 'Мониторинг' },
        ],
      },
    ],
  },
]

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  { name: 'Анна Соколова' },
  { name: 'Дмитрий Волков' },
  { name: 'Мария Иванова' },
  { name: 'Сергей Петров' },
  { name: 'Алексей Кузнецов' },
  { name: 'Ольга Николаева' },
]