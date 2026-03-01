export type TaskStatus = 'todo' | 'progress' | 'review' | 'blocked' | 'done'
export type TaskPriority = 'high' | 'medium' | 'low'

export interface Task {
  id: number
  projectId: string
  projectName: string
  title: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  progress: number
  dueDate: string
  tags: string
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo:     'Ожидает',
  progress: 'В работе',
  review:   'На ревью',
  blocked:  'Заблокировано',
  done:     'Готово',
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  high:   'Высокий',
  medium: 'Средний',
  low:    'Низкий',
}

export const KANBAN_COLUMNS: Array<{ id: TaskStatus; label: string; color: string }> = [
  { id: 'todo',     label: 'Ожидают',       color: '#616161' },
  { id: 'progress', label: 'В работе',       color: '#e65100' },
  { id: 'review',   label: 'На ревью',       color: '#1565c0' },
  { id: 'blocked',  label: 'Заблокировано',  color: '#c62828' },
  { id: 'done',     label: 'Готово',         color: '#2e7d32' },
]

export const AVATAR_COLORS = [
  '#1a73e8', '#e65100', '#2e7d32', '#c62828',
  '#6a1b9a', '#00838f', '#558b2f', '#d84315',
]

export function assigneeColor(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffff
  return AVATAR_COLORS[h % AVATAR_COLORS.length]
}
