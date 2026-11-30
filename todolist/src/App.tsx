import { useState, type FormEvent } from 'react'
import './App.css'

const storageKey = 'todolist.tasks'

type Task = { id: string; title: string; completed?: boolean }

function readTasks(): Task[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch (error) {
    console.error('Não foi possível ler as tarefas do localStorage.', error)
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [listError, setListError] = useState('')

  function saveTasks(nextTasks: Task[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextTasks))
    } catch {
      return false
    }

    setTasks(nextTasks)
    return true
  }

  function updateTasks(nextTasks: Task[]) {
    const saved = saveTasks(nextTasks)
    setListError(saved ? '' : 'Não foi possível salvar a alteração. Tente novamente.')
    return saved
  }

  function editTask(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault()
    const trimmedTitle = draft.trim()

    if (!trimmedTitle) {
      setListError('Digite um título para a tarefa.')
      return
    }

    if (updateTasks(tasks.map((task) => task.id === id ? { ...task, title: trimmedTitle } : task))) {
      setEditingId(null)
    }
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('Digite um título para a tarefa.')
      return
    }

    const nextTasks = [...tasks, { id: crypto.randomUUID(), title: trimmedTitle, completed: false }]
    if (!saveTasks(nextTasks)) {
      setError('Não foi possível salvar a tarefa. Tente novamente.')
      return
    }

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
      {listError && <p role="alert">{listError}</p>}
      {tasks.length === 0 ? (
        <p className="empty">Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul aria-label="Tarefas">
          {tasks.map((task) => (
            <li key={task.id}>
              {editingId === task.id ? (
                <form className="edit-task" onSubmit={(event) => editTask(event, task.id)}>
                  <label htmlFor="edit-title">Editar título da tarefa</label>
                  <div className="entry">
                    <input id="edit-title" value={draft} onChange={(event) => {
                      setDraft(event.target.value)
                      setListError('')
                    }} />
                    <button type="submit">Salvar</button>
                    <button type="button" onClick={() => {
                      setEditingId(null)
                      setListError('')
                    }}>Cancelar</button>
                  </div>
                </form>
              ) : (
                <>
                  <label className="task-title">
                    <input
                      type="checkbox"
                      checked={task.completed === true}
                      onChange={(event) => {
                        const completed = event.target.checked
                        updateTasks(tasks.map((item) => item.id === task.id ? { ...item, completed } : item))
                      }}
                    />
                    {task.title}
                  </label>
                  <span className={task.completed ? 'status completed' : 'status'}>
                    {task.completed ? 'Concluída' : 'Pendente'}
                  </span>
                  <div className="entry">
                    <button type="button" aria-label={`Editar ${task.title}`} onClick={() => {
                      setEditingId(task.id)
                      setDraft(task.title)
                      setListError('')
                    }}>Editar</button>
                    <button type="button" aria-label={`Remover ${task.title}`} onClick={() => {
                      updateTasks(tasks.filter((item) => item.id !== task.id))
                    }}>Remover</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
