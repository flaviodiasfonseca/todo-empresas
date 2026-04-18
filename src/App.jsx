import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TaskList from './components/TaskList'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export default function App() {
  const [companies, setCompanies] = useLocalStorage('companies', [])
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [selectedId, setSelectedId] = useState(null)

  const selectedCompany = companies.find(c => c.id === selectedId) || null

  function addCompany(name) {
    const newCompany = { id: generateId(), name }
    setCompanies(prev => [...prev, newCompany])
    setSelectedId(newCompany.id)
  }

  function deleteCompany(id) {
    setCompanies(prev => prev.filter(c => c.id !== id))
    setTasks(prev => prev.filter(t => t.companyId !== id))
    if (selectedId === id) setSelectedId(null)
  }

  function addTask({ text, note, priority }) {
    if (!selectedId) return
    setTasks(prev => [...prev, {
      id: generateId(),
      companyId: selectedId,
      text,
      note,
      priority,
      done: false,
      createdAt: Date.now()
    }])
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  function changePriority(id, priority) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, priority } : t))
  }

  function clearDone() {
    setTasks(prev => prev.filter(t => !(t.companyId === selectedId && t.done)))
  }

  const companyTasks = tasks.filter(t => t.companyId === selectedId)

  return (
    <div className="app">
      <Sidebar
        companies={companies}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onAdd={addCompany}
        onDelete={deleteCompany}
      />
      <TaskList
        company={selectedCompany}
        tasks={companyTasks}
        onAdd={addTask}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onChangePriority={changePriority}
        onClearDone={clearDone}
      />
    </div>
  )
}
