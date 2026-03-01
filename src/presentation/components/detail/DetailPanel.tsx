import { useState, useEffect, useCallback } from 'react'
import { useAppContext } from '@/presentation/context/AppContext'
import type { Task } from '@/domain/entities/Task'
import { STATUS_LABELS, PRIORITY_LABELS } from '@/domain/entities/Task'
import type { Project } from '@/domain/entities/Project'

interface DetailPanelProps {
  editingTask: Task | null
  isCreating: boolean
  onClose: () => void
}

interface FormData {
  title: string
  projectId: string
  projectName: string
  status: Task['status']
  priority: Task['priority']
  assignee: string
  progress: number
  dueDate: string
  tags: string
}

function flattenProjects(nodes: Project[], result: { id: string; label: string }[] = []): { id: string; label: string }[] {
  for (const n of nodes) {
    if (!n.children || n.children.length === 0) result.push({ id: n.id, label: n.label })
    else flattenProjects(n.children, result)
  }
  return result
}

export default function DetailPanel({ editingTask, isCreating, onClose }: DetailPanelProps) {
  const { createTask, updateTask, projects, teamMembers } = useAppContext()
  const leafProjects = flattenProjects(projects)
  const firstProject = leafProjects[0]

  const makeEmpty = useCallback((): FormData => ({
    title: '',
    projectId: firstProject?.id ?? '',
    projectName: firstProject?.label ?? '',
    status: 'todo',
    priority: 'medium',
    assignee: teamMembers[0]?.name ?? '',
    progress: 0,
    dueDate: new Date().toISOString().slice(0, 10),
    tags: '',
  }), [firstProject?.id, firstProject?.label, teamMembers])

  const [form, setForm] = useState<FormData>(makeEmpty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        projectId: editingTask.projectId,
        projectName: editingTask.projectName,
        status: editingTask.status,
        priority: editingTask.priority,
        assignee: editingTask.assignee,
        progress: editingTask.progress,
        dueDate: editingTask.dueDate,
        tags: editingTask.tags,
      })
      setErrors({})
    } else if (isCreating) {
      setForm(makeEmpty())
      setErrors({})
    }
  }, [editingTask, isCreating, makeEmpty])

  if (!editingTask && !isCreating) {
    return (
      <div className="detail-panel">
        <div className="detail-empty">
          <div className="detail-empty-icon">📋</div>
          <p>Выберите задачу для просмотра или нажмите «Добавить» для создания новой</p>
        </div>
      </div>
    )
  }

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {}
    if (!form.title.trim()) e.title = 'Обязательное поле'
    if (!form.projectId) e.projectId = 'Обязательное поле'
    if (!form.assignee) e.assignee = 'Обязательное поле'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleProjectChange = (id: string) => {
    const proj = leafProjects.find(p => p.id === id)
    setForm(f => ({ ...f, projectId: id, projectName: proj?.label ?? '' }))
  }

  const handleSave = () => {
    if (!validate()) return
    if (editingTask) {
      updateTask({ ...editingTask, ...form })
    } else {
      createTask(form)
    }
    onClose()
  }

  return (
    <div className="detail-panel">
      <div className="task-form">
        <div className="task-form__title">
          {editingTask ? 'Редактировать задачу' : 'Новая задача'}
        </div>

        <div className="form-group">
          <label className="form-label form-label--required">Название</label>
          <input
            className={`form-input${errors.title ? ' form-input--error' : ''}`}
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            placeholder="Введите название задачи"
          />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label className="form-label form-label--required">Проект</label>
          <select
            className={`form-select${errors.projectId ? ' form-input--error' : ''}`}
            value={form.projectId}
            onChange={e => handleProjectChange(e.target.value)}
          >
            {leafProjects.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Статус</label>
          <select
            className="form-select"
            value={form.status}
            onChange={e => setForm(f => ({ ...f, status: e.target.value as Task['status'] }))}
          >
            {(Object.entries(STATUS_LABELS) as [Task['status'], string][]).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Приоритет</label>
          <select
            className="form-select"
            value={form.priority}
            onChange={e => setForm(f => ({ ...f, priority: e.target.value as Task['priority'] }))}
          >
            {(Object.entries(PRIORITY_LABELS) as [Task['priority'], string][]).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label form-label--required">Исполнитель</label>
          <select
            className={`form-select${errors.assignee ? ' form-input--error' : ''}`}
            value={form.assignee}
            onChange={e => setForm(f => ({ ...f, assignee: e.target.value }))}
          >
            {teamMembers.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Прогресс: {form.progress}%</label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={form.progress}
            onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))}
            style={{ width: '100%' }}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Срок</label>
          <input
            type="date"
            className="form-input"
            value={form.dueDate}
            onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Теги (через запятую)</label>
          <input
            className="form-input"
            value={form.tags}
            onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
            placeholder="Frontend, UI, API..."
          />
        </div>

        <div className="form-actions">
          <button className="form-btn-save" onClick={handleSave}>
            {editingTask ? 'Сохранить' : 'Создать'}
          </button>
          <button className="form-btn-cancel" onClick={onClose}>Отмена</button>
        </div>
      </div>
    </div>
  )
}