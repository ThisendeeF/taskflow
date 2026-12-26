import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import type { TaskInput } from '../types/task'
import { useTaskStore } from '../store/taskStore'
import TaskForm from '../components/TaskForm'
import TaskDataStatus from '../components/TaskDataStatus'
import NotFoundPage from './NotFoundPage'

function EditTaskPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore((state) => state.hasLoaded)
  const updateTask = useTaskStore((state) => state.updateTask)

  const [error, setError] = useState('')

  const task = tasks.find((item) => item.id === Number(id))

  if (!hasLoaded) {
    return <TaskDataStatus />
  }

  if (!task) {
    return <NotFoundPage />
  }

  const initialValues: TaskInput = {
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate,
  }

  function handleUpdate(input: TaskInput) {
    setError('')

    try {
      updateTask(Number(id), input)

      navigate(`/tasks/${id}`, {
        state: {
          message: 'Task updated successfully.',
        },
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to update task.'
      )
    }
  }

  return (
    <section className="page">
      <Link className="back-link" to={`/tasks/${id}`}>
        <ArrowLeft size={18} aria-hidden="true" />
        Back to task details
      </Link>

      <header className="page-header">
        <h1>Edit task</h1>
        <p>Update your task details and plans.</p>
      </header>

      {error && (
        <p className="action-error" role="alert">
          {error}
        </p>
      )}

      <TaskForm
        key={task.id}
        initialValues={initialValues}
        submitLabel="Save changes"
        cancelPath={`/tasks/${id}`}
        onSubmit={handleUpdate}
      />
    </section>
  )
}

export default EditTaskPage