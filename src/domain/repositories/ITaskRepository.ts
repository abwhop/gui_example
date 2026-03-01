import type { Task } from '@/domain/entities/Task'

export interface ITaskRepository {
  getAll(): Task[]
  getById(id: number): Task | undefined
  create(task: Omit<Task, 'id'>): Task
  update(task: Task): Task
  delete(id: number): void
}
