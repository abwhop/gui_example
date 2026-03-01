import type { ITaskRepository } from '@/domain/repositories/ITaskRepository'
import type { Task } from '@/domain/entities/Task'
import { INITIAL_TASKS } from '@/infrastructure/data/initialData'

export class InMemoryTaskRepository implements ITaskRepository {
  private tasks: Task[] = INITIAL_TASKS.map(t => ({ ...t }))
  private nextId = INITIAL_TASKS.length + 1

  getAll(): Task[] {
    return [...this.tasks]
  }

  getById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id)
  }

  create(data: Omit<Task, 'id'>): Task {
    const task: Task = { ...data, id: this.nextId++ }
    this.tasks.push(task)
    return task
  }

  update(task: Task): Task {
    const idx = this.tasks.findIndex(t => t.id === task.id)
    if (idx !== -1) this.tasks[idx] = { ...task }
    return task
  }

  delete(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id)
  }
}