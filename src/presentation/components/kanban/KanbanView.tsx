import { Fragment, useState, useRef } from 'react'
import { useAppContext } from '@/presentation/context/AppContext'
import { KANBAN_COLUMNS, assigneeColor } from '@/domain/entities/Task'
import type { Task, TaskStatus } from '@/domain/entities/Task'

type GroupMode = 'status' | 'assignee'

function KanbanCard({ task, onDragStart, onDragEnd, onClick }: {
  task: Task
  onDragStart: () => void
  onDragEnd: () => void
  onClick: () => void
}) {
  const today = new Date().toISOString().slice(0, 10)
  const overdue = task.dueDate < today && task.status !== 'done'
  const { selectedTaskId } = useAppContext()

  return (
    <div
      className={`kanban-card${selectedTaskId === task.id ? ' kanban-card--selected' : ''}`}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
    >
      <div className="kanban-card-title">{task.title}</div>
      <div className="kanban-card-progress">
        <div className="kanban-progress-bar">
          <div
            className="kanban-progress-fill"
            style={{
              width: `${task.progress}%`,
              background: task.progress === 100 ? '#2e7d32' : task.progress >= 50 ? '#1a73e8' : '#e65100',
            }}
          />
        </div>
        <span className="kanban-progress-label">{task.progress}%</span>
      </div>
      <div className="kanban-card-footer">
        <span className="kanban-assignee">{task.assignee}</span>
        <span className={`kanban-date${overdue ? ' kanban-date--overdue' : ''}`}>{task.dueDate}</span>
      </div>
    </div>
  )
}

export default function KanbanView({ onEdit }: { onEdit: (task: Task) => void }) {
  const { tasks, updateTask, setSelectedTaskId } = useAppContext()
  const [groupMode, setGroupMode] = useState<GroupMode>('status')
  const [overColumn, setOverColumn] = useState<string | null>(null)
  const dragTaskRef = useRef<Task | null>(null)

  const handleDragStart = (task: Task) => { dragTaskRef.current = task }

  const handleDrop = (targetStatus: TaskStatus) => {
    const task = dragTaskRef.current
    if (task && task.status !== targetStatus) {
      updateTask({ ...task, status: targetStatus })
    }
    setOverColumn(null)
    dragTaskRef.current = null
  }

  if (groupMode === 'assignee') {
    const assignees = Array.from(new Set(tasks.map(t => t.assignee))).sort()
    return (
      <div className="kanban-panel">
        <div className="kanban-topbar">
          <span className="kanban-topbar-label">Группировка:</span>
          <button className="kanban-group-btn" onClick={() => setGroupMode('status')}>По статусу</button>
          <button className="kanban-group-btn kanban-group-btn--active">По исполнителю</button>
        </div>
        <div className="kanban-swimlane-grid">
          <div className="kanban-swimlane-corner" />
          {KANBAN_COLUMNS.map(col => (
            <div key={col.id} className="kanban-col-header ksw-col-hdr" style={{ borderTopColor: col.color }}>
              <span className="kanban-col-title">{col.label}</span>
            </div>
          ))}
          {assignees.map(assignee => {
            const initials = assignee.split(' ').map(w => w[0]).slice(0, 2).join('')
            const bg = assigneeColor(assignee)
            return (
              <Fragment key={assignee}>
                <div className="kanban-swimlane-label">
                  <div className="ksw-avatar" style={{ background: bg }}>{initials}</div>
                  <span className="ksw-name">{assignee}</span>
                </div>
                {KANBAN_COLUMNS.map(col => {
                  const colTasks = tasks.filter(t => t.assignee === assignee && t.status === col.id)
                  const key = `${assignee}::${col.id}`
                  return (
                    <div
                      key={key}
                      className={`kanban-swimlane-cell${overColumn === key ? ' kanban-col-body--over' : ''}`}
                      onDragOver={e => { e.preventDefault(); setOverColumn(key) }}
                      onDragLeave={() => setOverColumn(null)}
                      onDrop={() => handleDrop(col.id)}
                    >
                      {colTasks.map(task => (
                        <KanbanCard
                          key={task.id}
                          task={task}
                          onDragStart={() => handleDragStart(task)}
                          onDragEnd={() => { setOverColumn(null); dragTaskRef.current = null }}
                          onClick={() => { setSelectedTaskId(task.id); onEdit(task) }}
                        />
                      ))}
                    </div>
                  )
                })}
              </Fragment>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="kanban-panel">
      <div className="kanban-topbar">
        <span className="kanban-topbar-label">Группировка:</span>
        <button className="kanban-group-btn kanban-group-btn--active">По статусу</button>
        <button className="kanban-group-btn" onClick={() => setGroupMode('assignee')}>По исполнителю</button>
      </div>
      <div className="kanban-board">
        {KANBAN_COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id)
          return (
            <div key={col.id} className="kanban-column">
              <div className="kanban-col-header" style={{ borderTopColor: col.color }}>
                <span className="kanban-col-title">{col.label}</span>
                <span className="kanban-col-count">{colTasks.length}</span>
              </div>
              <div
                className={`kanban-col-body${overColumn === col.id ? ' kanban-col-body--over' : ''}`}
                onDragOver={e => { e.preventDefault(); setOverColumn(col.id) }}
                onDragLeave={() => setOverColumn(null)}
                onDrop={() => handleDrop(col.id)}
              >
                {colTasks.map(task => (
                  <KanbanCard
                    key={task.id}
                    task={task}
                    onDragStart={() => handleDragStart(task)}
                    onDragEnd={() => { setOverColumn(null); dragTaskRef.current = null }}
                    onClick={() => { setSelectedTaskId(task.id); onEdit(task) }}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}