import { useAppContext } from '@/presentation/context/AppContext'

export default function AppFooter() {
  const { tasks } = useAppContext()
  const todo = tasks.filter(t => t.status === 'todo').length
  const inProgress = tasks.filter(t => t.status === 'progress').length
  const done = tasks.filter(t => t.status === 'done').length
  const blocked = tasks.filter(t => t.status === 'blocked').length

  return (
    <footer className="app-footer">
      <span className="footer-item">
        <span className="footer-dot" style={{ background: '#616161' }} />
        Ожидают: {todo}
      </span>
      <span className="footer-item">
        <span className="footer-dot" style={{ background: '#e65100' }} />
        В работе: {inProgress}
      </span>
      <span className="footer-item">
        <span className="footer-dot" style={{ background: '#2e7d32' }} />
        Готово: {done}
      </span>
      <span className="footer-item">
        <span className="footer-dot" style={{ background: '#c62828' }} />
        Заблокировано: {blocked}
      </span>
    </footer>
  )
}