import type { Project } from '@/domain/entities/Project'
import type { TeamMember } from '@/domain/entities/TeamMember'

export interface IProjectRepository {
  getProjectTree(): Project[]
  getTeamMembers(): TeamMember[]
  getProjectName(projectId: string): string
}
