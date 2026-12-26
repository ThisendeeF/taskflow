
import { useState } from 'react'
import {
  Link,
  useParams,
  useLocation,
} from 'react-router-dom'

import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  FolderOpen,
} from 'lucide-react'

import { useTaskStore } from '../store/taskStore'
import { formatDate, isOverdue } from '../utils/taskUtils'
import TaskDataStatus from '../components/TaskDataStatus'
import NotFoundPage from './NotFoundPage'

function TaskDetailsPage() {
  const { id } = useParams()
  const location = useLocation()

  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )
  const completeTask = useTaskStore(
    (state) => state.completeTask
  )

  const [message, setMessage] = useState(
  typeof location.state?.message === 'string'
    ? location.state.message
    : ''
)
  const [actionError, setActionError] = useState('')

  const task = tasks.find(
    (item) => item.id === Number(id)
  )

  if (!hasLoaded) {
    return <TaskDataStatus />
  }

  if (!task) {
    return <NotFoundPage />
  }

  const handleComplete = () => {
    setMessage('')
    setActionError('')

    try {
      completeTask(task.id)
      setMessage('Task marked as completed.')
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : 'Unable to complete task.'
      )
    }
  }

  return (
    <section className="page">
      <Link className="back-link" to="/tasks">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to All Tasks
      </Link>

      <header className="page-header">
        <h1>Task details</h1>
        <p>View and manage your selected task.</p>
      </header>

      <article className="task-details-panel">
        <div className="task-card-header">
          <span className="detail-category">
            <FolderOpen size={18} aria-hidden="true" />
            {task.category}
          </span>

          <span
            className={`priority-badge priority-${task.priority.toLowerCase()}`}
          >
            {task.priority} priority
          </span>
        </div>

        <h2>{task.title}</h2>

        <p className="detail-description">
          {task.description}
        </p>

        <dl className="task-details-grid">
          <div>
            <dt>Status</dt>
            <dd>
              <span
                className={`status-badge status-${task.status.toLowerCase().replaceAll(' ', '-')}`}
              >
                {task.status}
              </span>
            </dd>
          </div>

          <div>
            <dt>Due date</dt>
            <dd className={isOverdue(task) ? 'overdue-text' : ''}>
              <CalendarDays size={17} aria-hidden="true" />

              <time dateTime={task.dueDate}>
                {formatDate(task.dueDate)}
              </time>

              {isOverdue(task) && ' (Overdue)'}
            </dd>
          </div>

          <div>
            <dt>Created on</dt>
            <dd>{formatDate(task.createdAt)}</dd>
          </div>

          <div>
            <dt>Workspace</dt>
            <dd>
              <Link
                className="workspace-link"
                to={`/spaces/${task.category.toLowerCase()}`}
              >
                {task.category}
              </Link>
            </dd>
          </div>
        </dl>

        <div className="task-actions">
          <button
            type="button"
            className="success-button"
            onClick={handleComplete}
            disabled={task.status === 'Completed'}
          >
            <CheckCircle2
              size={18}
              aria-hidden="true"
            />

            {task.status === 'Completed'
              ? 'Completed'
              : 'Mark complete'}
          </button>
        </div>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}

        {actionError && (
          <p className="action-error" role="alert">
            {actionError}
          </p>
        )}
      </article>
    </section>
  )
}

export default TaskDetailsPage
