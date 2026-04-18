const PRIORITY_LABELS = { high: 'Alta', medium: 'Média', low: 'Baixa' }
const PRIORITY_COLORS = { high: '#ff4d4d', medium: '#ff9500', low: '#34c759' }

export default function TaskItem({ task, onToggle, onDelete, onChangePriority }) {
  return (
    <div className={`task-item ${task.done ? 'done' : ''}`}>
      <button
        className="task-check"
        onClick={() => onToggle(task.id)}
        style={{ borderColor: PRIORITY_COLORS[task.priority] }}
      >
        {task.done && <span className="checkmark">✓</span>}
      </button>

      <div className="task-body">
        <span className="task-text">{task.text}</span>
        {task.note && <span className="task-note">{task.note}</span>}
      </div>

      <div className="task-meta">
        <select
          className="priority-select"
          value={task.priority}
          onChange={e => onChangePriority(task.id, e.target.value)}
          style={{ color: PRIORITY_COLORS[task.priority] }}
          onClick={e => e.stopPropagation()}
        >
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </select>

        <span
          className="priority-dot"
          style={{ background: PRIORITY_COLORS[task.priority] }}
          title={PRIORITY_LABELS[task.priority]}
        />
      </div>

      <button className="task-delete" onClick={() => onDelete(task.id)} title="Excluir">
        ×
      </button>
    </div>
  )
}
