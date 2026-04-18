import { useState } from 'react'
import TaskItem from './TaskItem'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export default function TaskList({ company, tasks, onAdd, onToggle, onDelete, onChangePriority, onClearDone }) {
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [priority, setPriority] = useState('medium')
  const [showNote, setShowNote] = useState(false)
  const [filter, setFilter] = useState('all') // all | active | done

  if (!company) {
    return (
      <main className="main empty-state">
        <div className="empty-icon">🏢</div>
        <p>Selecione ou crie uma empresa para começar</p>
      </main>
    )
  }

  function handleAdd() {
    const t = text.trim()
    if (!t) return
    onAdd({ text: t, note: note.trim(), priority })
    setText('')
    setNote('')
    setPriority('medium')
    setShowNote(false)
  }

  const filtered = tasks
    .filter(t => filter === 'all' || (filter === 'active' ? !t.done : t.done))
    .sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    })

  const doneCount = tasks.filter(t => t.done).length

  return (
    <main className="main">
      <div className="main-header">
        <div>
          <h1 className="main-title">{company.name}</h1>
          <p className="main-subtitle">{tasks.length} tarefa{tasks.length !== 1 ? 's' : ''} · {doneCount} concluída{doneCount !== 1 ? 's' : ''}</p>
        </div>
        {doneCount > 0 && (
          <button className="btn-clear-done" onClick={onClearDone}>
            Limpar concluídas
          </button>
        )}
      </div>

      <div className="add-task-box">
        <div className="add-task-row">
          <input
            className="add-task-input"
            placeholder="Adicionar tarefa..."
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <select
            className="priority-select-add"
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="high">🔴 Alta</option>
            <option value="medium">🟡 Média</option>
            <option value="low">🟢 Baixa</option>
          </select>
          <button className="btn-add" onClick={handleAdd}>Adicionar</button>
        </div>
        <div className="add-task-note-row">
          <button className="btn-note-toggle" onClick={() => setShowNote(v => !v)}>
            {showNote ? '− Remover nota' : '+ Adicionar nota'}
          </button>
          {showNote && (
            <input
              className="note-input"
              placeholder="Nota opcional..."
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          )}
        </div>
      </div>

      <div className="filter-tabs">
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Todas' : f === 'active' ? 'Pendentes' : 'Concluídas'}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filtered.length === 0 ? (
          <div className="empty-tasks">
            {filter === 'done' ? 'Nenhuma tarefa concluída.' : 'Nenhuma tarefa pendente.'}
          </div>
        ) : (
          filtered.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onChangePriority={onChangePriority}
            />
          ))
        )}
      </div>
    </main>
  )
}
