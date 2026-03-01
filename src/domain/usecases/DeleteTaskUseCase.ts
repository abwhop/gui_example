import type { ITaskRepository } from '@/domain/repositories/ITaskRepository'

export class DeleteTaskUseCase {
  constructor(private repo: ITaskRepository) {}

  execute(id: number): void {
    this.repo.delete(id)
  }
}