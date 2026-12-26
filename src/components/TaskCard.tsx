
import type { Task } from '../types/task'
import {
  formatDate,
  isOverdue,
  isDueToday,
} from '../utils/taskUtils'

import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

interface TaskCardProps {
  task: Task
}

function TaskCard({ task }: TaskCardProps) {
  const overdue = isOverdue(task)
  const dueToday = isDueToday(task)

  const priorityClass = task.priority.toLowerCase()

  const statusClass = task.status
    .toLowerCase()
    .replaceAll(' ', '-')

  return (
    <article className="task-card">
      <div className="task-card-header">
        <span className="category-label">
          {task.category}
        </span>

        <span className={`priority-badge priority-${priorityClass}`}>
          {task.priority} priority
        </span>
      </div>

       <h3>
    <Link
        className="task-title-link"
        to={`/tasks/${task.id}`}
    >
        <span>{task.title}</span>

        <ArrowUpRight
        size={18}
        aria-hidden="true"
        />
    </Link>
    </h3>
      <p className="task-description">
        {task.description}
      </p>

      <div className="task-card-footer">
        <span className={`status-badge status-${statusClass}`}>
          {task.status}
        </span>

        <span
          className={`task-date ${overdue ? 'overdue' : ''}`}
        >
          {overdue
            ? 'Overdue: '
            : dueToday
              ? 'Due today: '
              : 'Due: '}

          <time dateTime={task.dueDate}>
            {formatDate(task.dueDate)}
          </time>
        </span>
      </div>
    </article>
  )
}

export default TaskCard
