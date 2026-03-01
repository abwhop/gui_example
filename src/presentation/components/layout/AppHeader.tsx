import { useAppContext } from '@/presentation/context/AppContext'

export default function AppHeader() {
  const { tasks } = useAppContext()
  const total = tasks.length
  const inProgress = tasks.filter(t => t.status === 'progress').length
  const done = tasks.filter(t => t.status === 'done').length

  return (
    <header className="app-header">
      <div className="logo">
        <div className="logo-icon">📋</div>
        Task Manager
        <span className="header-subtitle">Управление задачами</span>
      </div>
      <div className="header-spacer" />
      <div className="header-stats">
        <div className="header-stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Всего</span>
        </div>
        <div className="header-stat">
          <span className="stat-value">{inProgress}</span>
          <span className="stat-label">В работе</span>
        </div>
        <div className="header-stat">
          <span className="stat-value">{done}</span>
          <span className="stat-label">Готово</span>
        </div>
      </div>
    </header>
  )
}