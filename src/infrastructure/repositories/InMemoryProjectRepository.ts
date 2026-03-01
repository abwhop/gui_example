import type { IProjectRepository } from '@/domain/repositories/IProjectRepository'
import type { Project } from '@/domain/entities/Project'
import type { TeamMember } from '@/domain/entities/TeamMember'
import { INITIAL_PROJECTS, INITIAL_TEAM_MEMBERS } from '@/infrastructure/data/initialData'

export class InMemoryProjectRepository implements IProjectRepository {
  getProjectTree(): Project[] {
    return INITIAL_PROJECTS
  }

  getTeamMembers(): TeamMember[] {
    return INITIAL_TEAM_MEMBERS
  }

  getProjectName(projectId: string): string {
    const find = (nodes: Project[]): string | null => {
      for (const node of nodes) {
        if (node.id === projectId) return node.label
        if (node.children) {
          const found = find(node.children)
          if (found) return found
        }
      }
      return null
    }
    return find(INITIAL_PROJECTS) ?? projectId
  }
}