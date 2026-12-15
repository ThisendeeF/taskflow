
import { useEffect, useState } from 'react'
import { getTasks } from '../services/taskService'
import type { Task } from '../types/task'

function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks()
        setTasks(data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  return (
    <main className="home-page">
      <span className="brand">My Task Manager</span>

      <h1>Different spaces. One organised life.</h1>

      <p>
        Organise your tasks across university, work
        and personal life, all in one place.
      </p>

      {loading && <p>Loading tasks...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <span className="status-label">
          {tasks.length} tasks loaded successfully
        </span>
      )}
    </main>
  )
}

export default HomePage
