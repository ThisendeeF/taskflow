
import { useState } from 'react'
import {
  Link,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import type { TaskInput } from '../types/task'
import { useTaskStore } from '../store/taskStore'
import { getSpacePath } from '../utils/categories'
import TaskForm from '../components/TaskForm'
import TaskDataStatus from '../components/TaskDataStatus'

function CreateTaskPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const spaces = useTaskStore((state) => state.spaces)
  const addTask = useTaskStore((state) => state.addTask)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  const [error, setError] = useState('')

  const requestedCategory = searchParams.get('category')

  const selectedCategory = spaces.find(
    (category) => category === requestedCategory
  )

  const initialValues: TaskInput = {
    title: '',
    description: '',
    category: selectedCategory ?? 'Personal',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '',
  }

  const cancelPath = selectedCategory
    ? getSpacePath(selectedCategory)
    : '/tasks'

  function handleCreate(input: TaskInput) {
    setError('')

    try {
      const task = addTask(input)

      navigate(`/tasks/${task.id}`, {
        state: {
          message: 'Task created successfully.',
        },
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to create task.'
      )
    }
  }

  return (
    <section className="page">
      <Link className="back-link" to={cancelPath}>
        <ArrowLeft size={18} aria-hidden="true" />
        Back to tasks
      </Link>

      <header className="page-header">
        <h1>Create a task</h1>
        <p>
          Plan something new and organise it in your space.
        </p>
      </header>

      <TaskDataStatus />

      {hasLoaded && (
        <>
          {error && (
            <p className="action-error" role="alert">
              {error}
            </p>
          )}

          <TaskForm
            initialValues={initialValues}
            submitLabel="Create task"
            cancelPath={cancelPath}
            onSubmit={handleCreate}
          />
        </>
      )}
    </section>
  )
}

export default CreateTaskPage
