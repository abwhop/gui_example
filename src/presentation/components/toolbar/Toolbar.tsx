import { useAppContext } from '@/presentation/context/AppContext'

interface ToolbarProps {
  onAdd: () => void
  onDelete: () => void
}

export default function Toolbar({ onAdd, onDelete }: ToolbarProps) {
  const { viewMode, setViewMode, searchQuery, setSearchQuery, selectedTaskId } = useAppContext()

  return (
    <div className="toolbar">
      <button className="toolbar-btn toolbar-btn--primary" onClick={onAdd}>
        + Добавить
      </button>
      <button
        className="toolbar-btn"
        onClick={onDelete}
        disabled={selectedTaskId === null}
      >
        🗑 Удалить
      </button>
      <div className="toolbar-separator" />
      <button
        className={`toolbar-btn${viewMode === 'grid' ? ' toolbar-btn--active' : ''}`}
        onClick={() => setViewMode('grid')}
      >
        ☰ Таблица
      </button>
      <button
        className={`toolbar-btn${viewMode === 'kanban' ? ' toolbar-btn--active' : ''}`}
        onClick={() => setViewMode('kanban')}
      >
        ⊞ Канбан
      </button>
      <div className="toolbar-spacer" />
      <input
        className="toolbar-search"
        type="text"
        placeholder="Поиск..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
      />
    </div>
  )
}