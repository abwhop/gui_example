import { useState } from 'react'
import { useAppContext } from '@/presentation/context/AppContext'
import type { Task } from '@/domain/entities/Task'
import AppHeader from '@/presentation/components/layout/AppHeader'
import AppSidebar from '@/presentation/components/layout/AppSidebar'
import AppFooter from '@/presentation/components/layout/AppFooter'
import Toolbar from '@/presentation/components/toolbar/Toolbar'
import GridView from '@/presentation/components/grid/GridView'
import KanbanView from '@/presentation/components/kanban/KanbanView'
import DetailPanel from '@/presentation/components/detail/DetailPanel'
import Toast from '@/presentation/components/common/Toast'

export default function AppLayout() {
  const { viewMode, selectedTaskId, deleteTask, setSelectedTaskId, toastMsg } = useAppContext()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const handleAdd = () => {
    setEditingTask(null)
    setIsCreating(true)
    setSelectedTaskId(null)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setIsCreating(false)
  }

  const handleDelete = () => {
    if (selectedTaskId !== null) {
      deleteTask(selectedTaskId)
      setSelectedTaskId(null)
      setEditingTask(null)
      setIsCreating(false)
    }
  }

  const handleClose = () => {
    setEditingTask(null)
    setIsCreating(false)
    setSelectedTaskId(null)
  }

  return (
    <div className="app-root">
      <AppHeader />
      <div className="app-body">
        <AppSidebar />
        <main className="app-main">
          <Toolbar onAdd={handleAdd} onDelete={handleDelete} />
          <div className="content-area">
            {viewMode === 'grid'
              ? <GridView onEdit={handleEdit} />
              : <KanbanView onEdit={handleEdit} />
            }
            <DetailPanel
              editingTask={editingTask}
              isCreating={isCreating}
              onClose={handleClose}
            />
          </div>
        </main>
      </div>
      <AppFooter />
      <Toast message={toastMsg} />
    </div>
  )
}