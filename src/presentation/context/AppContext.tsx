import { createContext, useContext, useState, useCallback, useRef, useMemo, type ReactNode } from 'react'
import type { Task } from '@/domain/entities/Task'
import type { Project } from '@/domain/entities/Project'
import type { TeamMember } from '@/domain/entities/TeamMember'
import { InMemoryTaskRepository } from '@/infrastructure/repositories/InMemoryTaskRepository'
import { InMemoryProjectRepository } from '@/infrastructure/repositories/InMemoryProjectRepository'
import { GetTasksUseCase } from '@/domain/usecases/GetTasksUseCase'
import { CreateTaskUseCase } from '@/domain/usecases/CreateTaskUseCase'
import { UpdateTaskUseCase } from '@/domain/usecases/UpdateTaskUseCase'
import { DeleteTaskUseCase } from '@/domain/usecases/DeleteTaskUseCase'

const taskRepo = new InMemoryTaskRepository()
const projectRepo = new InMemoryProjectRepository()
const getTasksUC = new GetTasksUseCase(taskRepo)
const createTaskUC = new CreateTaskUseCase(taskRepo)
const updateTaskUC = new UpdateTaskUseCase(taskRepo)
const deleteTaskUC = new DeleteTaskUseCase(taskRepo)

const PROJECTS = projectRepo.getProjectTree()
const TEAM_MEMBERS = projectRepo.getTeamMembers()

export type ViewMode = 'grid' | 'kanban'

interface AppContextValue {
  tasks: Task[]
  projects: Project[]
  teamMembers: TeamMember[]
  selectedProjectId: string
  setSelectedProjectId: (id: string) => void
  selectedTaskId: number | null
  setSelectedTaskId: (id: number | null) => void
  viewMode: ViewMode
  setViewMode: (mode: ViewMode) => void
  searchQuery: string
  setSearchQuery: (q: string) => void
  createTask: (data: Omit<Task, 'id'>) => void
  updateTask: (task: Task) => void
  deleteTask: (id: number) => void
  toastMsg: string
}

const AppContext = createContext<AppContextValue | null>(null)

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedProjectId, setSelectedProjectIdState] = useState('all')
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [searchQuery, setSearchQueryState] = useState('')
  const [version, setVersion] = useState(0)
  const [toastMsg, setToastMsg] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const projectIdRef = useRef('all')
  const searchRef = useRef('')

  const tasks = useMemo(
    () => getTasksUC.execute({ projectId: projectIdRef.current, search: searchRef.current }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [version, selectedProjectId, searchQuery],
  )

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setToastMsg(''), 2500)
  }, [])

  const setSelectedProjectId = useCallback((id: string) => {
    projectIdRef.current = id
    setSelectedProjectIdState(id)
  }, [])

  const setSearchQuery = useCallback((q: string) => {
    searchRef.current = q
    setSearchQueryState(q)
  }, [])

  const createTask = useCallback((data: Omit<Task, 'id'>) => {
    createTaskUC.execute(data)
    setVersion(v => v + 1)
    showToast('Задача создана')
  }, [showToast])

  const updateTask = useCallback((task: Task) => {
    updateTaskUC.execute(task)
    setVersion(v => v + 1)
    showToast('Задача обновлена')
  }, [showToast])

  const deleteTask = useCallback((id: number) => {
    deleteTaskUC.execute(id)
    setVersion(v => v + 1)
    showToast('Задача удалена')
  }, [showToast])

  return (
    <AppContext.Provider value={{
      tasks,
      projects: PROJECTS,
      teamMembers: TEAM_MEMBERS,
      selectedProjectId,
      setSelectedProjectId,
      selectedTaskId,
      setSelectedTaskId,
      viewMode,
      setViewMode,
      searchQuery,
      setSearchQuery,
      createTask,
      updateTask,
      deleteTask,
      toastMsg,
    }}>
      {children}
    </AppContext.Provider>
  )
}