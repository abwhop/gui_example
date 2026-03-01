import type { ITaskRepository } from '@/domain/repositories/ITaskRepository'
import type { Task, TaskStatus } from '@/domain/entities/Task'

export interface TaskFilter {
  projectId?: string
  status?: TaskStatus | 'all'
  search?: string
}

export class GetTasksUseCase {
  constructor(private repo: ITaskRepository) {}

  execute(filter: TaskFilter = {}): Task[] {
    let tasks = this.repo.getAll()

    if (filter.projectId && filter.projectId !== 'all') {
      tasks = tasks.filter(t => t.projectId.startsWith(filter.projectId!))
    }

    if (filter.status && filter.status !== 'all') {
      tasks = tasks.filter(t => t.status === filter.status)
    }

    if (filter.search) {
      const q = filter.search.toLowerCase().trim()
      if (q) {
        tasks = tasks.filter(t =>
          t.title.toLowerCase().includes(q) ||
          t.assignee.toLowerCase().includes(q) ||
          t.tags.toLowerCase().includes(q)
        )
      }
    }

    return tasks
  }
}