import { useAppContext } from '@/presentation/context/AppContext'
import { STATUS_LABELS, PRIORITY_LABELS, assigneeColor } from '@/domain/entities/Task'
import type { Task } from '@/domain/entities/Task'

function ProgressBar({ value }: { value: number }) {
  const color = value === 100 ? '#2e7d32' : value >= 50 ? '#1a73e8' : '#e65100'
  return (
    <div className="col-progress">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="progress-label">{value}%</span>
    </div>
  )
}

function TagList({ tags }: { tags: string }) {
  const list = tags.split(',').map(t => t.trim()).filter(Boolean)
  if (list.length === 0) return null
  return (
    <div className="col-tags">
      {list.map(tag => <span key={tag} className="tag-chip">{tag}</span>)}
    </div>
  )
}

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('')
  const bg = assigneeColor(name)
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: 26, height: 26, borderRadius: '50%', background: bg,
      color: '#fff', fontSize: 11, fontWeight: 700, marginRight: 6, flexShrink: 0,
    }}>
      {initials}
    </span>
  )
}

export default function GridView({ onEdit }: { onEdit: (task: Task) => void }) {
  const { tasks, selectedTaskId, setSelectedTaskId } = useAppContext()
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="grid-panel">
      <div className="panel-header">
        <div className="panel-title">
          Задачи
          <span className="panel-badge">{tasks.length}</span>
        </div>
      </div>
      <div className="grid-scroll-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Название</th>
              <th>Проект</th>
              <th>Статус</th>
              <th>Приоритет</th>
              <th>Исполнитель</th>
              <th>Прогресс</th>
              <th>Срок</th>
              <th>Теги</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: 32, color: '#9e9e9e' }}>
                  Задачи не найдены
                </td>
              </tr>
            ) : tasks.map(task => {
              const overdue = task.dueDate < today && task.status !== 'done'
              return (
                <tr
                  key={task.id}
                  className={selectedTaskId === task.id ? 'selected' : ''}
                  onClick={() => { setSelectedTaskId(task.id); onEdit(task) }}
                >
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.projectName}</td>
                  <td>
                    <span className={`status-badge status-${task.status}`}>
                      {STATUS_LABELS[task.status]}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge priority-${task.priority}`}>
                      {PRIORITY_LABELS[task.priority]}
                    </span>
                  </td>
                  <td style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
                    <Avatar name={task.assignee} />
                    {task.assignee}
                  </td>
                  <td style={{ minWidth: 120 }}>
                    <ProgressBar value={task.progress} />
                  </td>
                  <td style={{
                    color: overdue ? '#c62828' : undefined,
                    whiteSpace: 'nowrap',
                    fontWeight: overdue ? 600 : undefined,
                  }}>
                    {task.dueDate}
                  </td>
                  <td>
                    <TagList tags={task.tags} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}