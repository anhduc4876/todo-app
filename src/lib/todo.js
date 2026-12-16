export const MAX_TITLE = 100

export function validateTitle(title) {
  const t = (title ?? '').trim()
  if (t.length === 0) return 'empty'
  if (t.length > MAX_TITLE) return 'too_long'
  return null
}

export function createTask(title) {
  const reason = validateTitle(title)
  if (reason === 'empty') throw new Error('Tên công việc không được để trống')
  if (reason === 'too_long') throw new Error('Tên công việc tối đa 100 ký tự')
  return { id: crypto.randomUUID(), title: title.trim(), done: false }
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done)
  if (filter === 'done') return tasks.filter((t) => t.done)
  return tasks
}

export function clearDone(tasks) {
  return tasks.filter((t) => !t.done)
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}

export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem('todos', JSON.stringify(tasks))
}
