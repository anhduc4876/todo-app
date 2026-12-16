import { useEffect, useState } from 'react'
import './App.css'
import {
  createTask, toggleTask, removeTask, filterTasks,
  countRemaining, loadTasks, saveTasks, clearDone, MAX_TITLE,
} from './lib/todo'

const FILTERS = [
  ['all', 'Tất cả'],
  ['active', 'Chưa xong'],
  ['done', 'Đã xong'],
]

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => saveTasks(tasks), [tasks])

  function handleSubmit(e) {
    e.preventDefault()
    try {
      setTasks([...tasks, createTask(title)])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app">
      <h1>Todo</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Tên công việc</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Thêm</button>
        <small aria-label="Số ký tự">{title.trim().length}/{MAX_TITLE}</small>
      </form>
      {error && <p role="alert" className="error">{error}</p>}

      <div className="filters">
        {FILTERS.map(([key, label]) => (
          <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>

      <ul>
        {filterTasks(tasks, filter).map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done}
                onChange={() => setTasks(toggleTask(tasks, t.id))} />
              <span className={t.done ? 'done' : ''}>{t.title}</span>
            </label>
            <button onClick={() => setTasks(removeTask(tasks, t.id))}>Xóa</button>
          </li>
        ))}
      </ul>
      <p>Còn {countRemaining(tasks)} việc</p>
      <button onClick={() => setTasks(clearDone(tasks))}>Xóa việc đã xong</button>
    </main>
  )
}
