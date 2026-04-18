import { useState } from 'react'

export default function Sidebar({ companies, selectedId, onSelect, onAdd, onDelete }) {
  const [input, setInput] = useState('')
  const [adding, setAdding] = useState(false)

  function handleAdd() {
    const name = input.trim()
    if (!name) return
    onAdd(name)
    setInput('')
    setAdding(false)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="logo">✅ TodoBiz</span>
      </div>

      <div className="sidebar-section-label">EMPRESAS</div>

      <ul className="company-list">
        {companies.map(c => (
          <li
            key={c.id}
            className={`company-item ${c.id === selectedId ? 'active' : ''}`}
            onClick={() => onSelect(c.id)}
          >
            <span className="company-icon">{c.name[0].toUpperCase()}</span>
            <span className="company-name">{c.name}</span>
            <button
              className="company-delete"
              onClick={e => { e.stopPropagation(); onDelete(c.id) }}
              title="Remover empresa"
            >×</button>
          </li>
        ))}
      </ul>

      {adding ? (
        <div className="add-company-form">
          <input
            autoFocus
            placeholder="Nome da empresa"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAdd(); if (e.key === 'Escape') setAdding(false) }}
          />
          <div className="add-company-actions">
            <button className="btn-confirm" onClick={handleAdd}>Adicionar</button>
            <button className="btn-cancel" onClick={() => setAdding(false)}>Cancelar</button>
          </div>
        </div>
      ) : (
        <button className="add-company-btn" onClick={() => setAdding(true)}>
          + Nova empresa
        </button>
      )}
    </aside>
  )
}
