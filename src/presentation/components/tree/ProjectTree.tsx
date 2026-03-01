import { useState } from 'react'
import type { Project } from '@/domain/entities/Project'
import { useAppContext } from '@/presentation/context/AppContext'

function TreeNode({ node, depth }: { node: Project; depth: number }) {
  const { selectedProjectId, setSelectedProjectId } = useAppContext()
  const [expanded, setExpanded] = useState(depth < 2)
  const hasChildren = Boolean(node.children && node.children.length > 0)
  const isActive = selectedProjectId === node.id
  const icon = hasChildren ? (expanded ? '📂' : '📁') : '📄'

  return (
    <div>
      <div
        className={`tree-node${isActive ? ' tree-node--active' : ''}`}
        style={{ paddingLeft: `${8 + depth * 16}px` }}
        onClick={() => {
          if (hasChildren) setExpanded(e => !e)
          setSelectedProjectId(node.id)
        }}
      >
        <span className="tree-node__arrow">
          {hasChildren ? (expanded ? '▾' : '▸') : ''}
        </span>
        <span className="tree-node__icon">{icon}</span>
        <span className="tree-node__label">{node.label}</span>
      </div>
      {hasChildren && expanded && node.children!.map(child => (
        <TreeNode key={child.id} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}

export default function ProjectTree() {
  const { projects } = useAppContext()
  return (
    <div className="sidebar-tree">
      {projects.map(node => (
        <TreeNode key={node.id} node={node} depth={0} />
      ))}
    </div>
  )
}