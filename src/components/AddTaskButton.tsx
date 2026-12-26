
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { TaskCategory } from '../types/task'

interface AddTaskButtonProps {
  category?: TaskCategory
}

function AddTaskButton({
  category,
}: AddTaskButtonProps) {
  const path = category
    ? `/tasks/new?category=${encodeURIComponent(category)}`
    : '/tasks/new'

  return (
    <Link className="primary-button" to={path}>
      <Plus size={19} aria-hidden="true" />
      Add task
    </Link>
  )
}

export default AddTaskButton
