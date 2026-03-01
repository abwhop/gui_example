import ProjectTree from '@/presentation/components/tree/ProjectTree'

export default function AppSidebar() {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-section-title">Проекты</div>
      <ProjectTree />
    </aside>
  )
}