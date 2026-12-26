
import { Link } from 'react-router-dom'
import type { Task, TaskCategory } from '../types/task'
import { getCompletionPercentage } from '../utils/taskUtils'
import ProgressBar from './ProgressBar'

interface SpaceCardProps {
  category: TaskCategory
  tasks: Task[]
}

function SpaceCard({
  category,
  tasks,
}: SpaceCardProps) {
  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const percentage = getCompletionPercentage(tasks)

  return (
    <Link
      className="space-card"
      to={`/spaces/${category.toLowerCase()}`}
    >
      <div className="space-card-heading">
        <h3>{category}</h3>
        <span>{tasks.length} tasks</span>
      </div>

      <p>
        {completed} of {tasks.length} completed
      </p>

      <ProgressBar
        percentage={percentage}
        label={`${category} completion`}
      />

      <span className="space-percentage">
        {percentage}% complete
      </span>
    </Link>
  )
}

export default SpaceCard
