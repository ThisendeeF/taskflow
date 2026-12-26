
import { useParams } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { categories } from '../utils/categories'
import TaskDataStatus from '../components/TaskDataStatus'
import NotFoundPage from './NotFoundPage'

function SpacePage() {
  const { category } = useParams()

  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  const selectedCategory = categories.find(
    (item) => item.toLowerCase() === category
  )

  if (!selectedCategory) {
    return <NotFoundPage />
  }

  const spaceTasks = tasks.filter(
    (task) => task.category === selectedCategory
  )

  return (
    <section className="page">
      <header className="page-header">
        <h1>{selectedCategory}</h1>
        <p>Manage your {selectedCategory.toLowerCase()} tasks.</p>
      </header>

      <TaskDataStatus />

      {hasLoaded && (
        spaceTasks.length === 0 ? (
          <p className="data-message">
            No tasks in this space.
          </p>
        ) : (
          <ul className="task-preview-list">
            {spaceTasks.map((task) => (
              <li key={task.id}>
                <strong>{task.title}</strong>
                <span>{task.status}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </section>
  )
}

export default SpacePage
