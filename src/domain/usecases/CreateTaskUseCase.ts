import type { ITaskRepository } from '@/domain/repositories/ITaskRepository'
import type { Task } from '@/domain/entities/Task'

export class CreateTaskUseCase {
  constructor(private repo: ITaskRepository) {}

  execute(data: Omit<Task, 'id'>): Task {
    return this.repo.create(data)
  }
}