import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Task, TaskCategory } from '../types/task'
import { getCompletionPercentage } from '../utils/taskUtils'
import { categoryIcons } from '../utils/categoryIcons'
import { defaultCategories, getSpacePath } from '../utils/categories'
import ProgressBar from './ProgressBar'

interface SpaceCardProps {
  category: TaskCategory
  tasks: Task[]
}

function SpaceCard({ category, tasks }: SpaceCardProps) {
  const completed = tasks.filter((task) => task.status === 'Completed').length
  const percentage = getCompletionPercentage(tasks)
  const Icon = defaultCategories.includes(category)
    ? categoryIcons[category]
    : categoryIcons.Other
  const variant = defaultCategories.includes(category)
    ? category.toLowerCase()
    : 'custom'

  return (
    <Link
      className={`space-card space-${variant}`}
      to={getSpacePath(category)}
    >
      <div className="space-card-top">
        <span className="space-icon">
          <Icon size={22} aria-hidden="true" />
        </span>
        <ArrowUpRight size={19} className="space-arrow" aria-hidden="true" />
      </div>

      <div className="space-card-heading">
        <h3>{category}</h3>
        <span>{tasks.length} tasks</span>
      </div>

      <div className="space-progress-label">
        <span>{completed} of {tasks.length} completed</span>
        <strong>{percentage}%</strong>
      </div>
      <ProgressBar percentage={percentage} label={`${category} completion`} />
    </Link>
  )
}

export default SpaceCard
