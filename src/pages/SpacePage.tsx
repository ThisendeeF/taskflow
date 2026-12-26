
import { useParams } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { categories } from '../utils/categories'
import { getCompletionPercentage } from '../utils/taskUtils'

import TaskDataStatus from '../components/TaskDataStatus'
import TaskList from '../components/TaskList'
import ProgressBar from '../components/ProgressBar'
import NotFoundPage from './NotFoundPage'
import AddTaskButton from '../components/AddTaskButton'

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

  const completed = spaceTasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const percentage =
    getCompletionPercentage(spaceTasks)

  return (
    <section className="page">
      <header className="page-header page-header-actions">
        <div>
            <h1>{selectedCategory}</h1>

            <p>
            Manage your {selectedCategory.toLowerCase()} tasks.
            </p>
        </div>

        <AddTaskButton category={selectedCategory} />
    </header>

      <TaskDataStatus />

      {hasLoaded && (
        <>
          <section className="completion-panel">
            <div className="completion-heading">
              <h2>Space progress</h2>
              <strong>{percentage}%</strong>
            </div>

            <ProgressBar
              percentage={percentage}
              label={`${selectedCategory} task completion`}
            />

            <p>
              {completed} of {spaceTasks.length} tasks completed
            </p>
          </section>

          <p className="list-summary">
            {spaceTasks.length} tasks
          </p>

          <TaskList
            tasks={spaceTasks}
            emptyMessage="No tasks in this space yet."
          />
        </>
      )}
    </section>
  )
}

export default SpacePage
