import { useState, type FormEvent } from 'react'
import './App.css'

const storageKey = 'todolist.tasks'

type Task = { id: string; title: string }

function readTasks(): Task[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('Digite um título para a tarefa.')
      return
    }

    const nextTasks = [...tasks, { id: crypto.randomUUID(), title: trimmedTitle }]
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextTasks))
    } catch {
      setError('Não foi possível salvar a tarefa. Tente novamente.')
      return
    }

    setTasks(nextTasks)
    setTitle('')
    setError('')
  }

  return (
    <main>
      <h1>Minhas tarefas</h1>
      <form onSubmit={addTask}>
        <label htmlFor="title">Título da tarefa</label>
        <div className="entry">
          <input
            id="title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              setError('')
            }}
            aria-invalid={Boolean(error) && !title.trim()}
            aria-describedby={error ? 'task-error' : undefined}
          />
          <button type="submit">Adicionar</button>
        </div>
        {error && <p id="task-error" role="alert">{error}</p>}
      </form>
      {tasks.length === 0 ? (
        <p className="empty">Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul aria-label="Tarefas">
          {tasks.map((task) => (
            <li key={task.id}>
              <span>{task.title}</span>
              <span className="status">Pendente</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
