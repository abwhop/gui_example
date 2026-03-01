import type { ITaskRepository } from '@/domain/repositories/ITaskRepository'
import type { Task } from '@/domain/entities/Task'

export class UpdateTaskUseCase {
  constructor(private repo: ITaskRepository) {}

  execute(task: Task): Task {
    return this.repo.update(task)
  }
}