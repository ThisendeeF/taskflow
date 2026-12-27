import { useLocation, useParams } from 'react-router-dom'

import { useTaskStore } from '../store/taskStore'
import { useTaskFilters } from '../hooks/useTaskFilters'

import type { TaskCategory } from '../types/task'
import { getCompletionPercentage } from '../utils/taskUtils'

import TaskDataStatus from '../components/TaskDataStatus'
import ProgressBar from '../components/ProgressBar'
import TaskList from '../components/TaskList'
import AddTaskButton from '../components/AddTaskButton'
import TaskFiltersBar from '../components/TaskFiltersBar'

import NotFoundPage from './NotFoundPage'

function SpacePage() {
  const { category } = useParams()
  const spaces = useTaskStore((state) => state.spaces)

  const selectedCategory = spaces.find(
    (item) => item.toLowerCase() === category?.toLowerCase()
  )

  if (!selectedCategory) {
    return <NotFoundPage />
  }

  return (
    <SpaceContent
      key={selectedCategory}
      category={selectedCategory}
    />
  )
}

interface SpaceContentProps {
  category: TaskCategory
}

function SpaceContent({ category }: SpaceContentProps) {
  const tasks = useTaskStore((state) => state.tasks)
  const location = useLocation()
  const message = typeof location.state?.message === 'string'
    ? location.state.message
    : ''

  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  const spaceTasks = tasks.filter(
    (task) => task.category === category
  )

  const {
    filters,
    filteredTasks,
    updateFilter,
    resetFilters,
  } = useTaskFilters(spaceTasks)

  const completed = spaceTasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const percentage =
    getCompletionPercentage(spaceTasks)

  return (
    <section className="page">
      <header className="page-header page-header-actions">
        <div>
          <h1>{category}</h1>

          <p>
            Manage your {category.toLowerCase()} tasks.
          </p>
        </div>

        <AddTaskButton category={category} />
      </header>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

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
              label={`${category} task completion`}
            />

            <p>
              {completed} of {spaceTasks.length} tasks
              completed
            </p>
          </section>

          <TaskFiltersBar
            filters={filters}
            onChange={updateFilter}
            onReset={resetFilters}
            totalCount={spaceTasks.length}
            resultCount={filteredTasks.length}
            showCategory={false}
          />

          <TaskList
            tasks={filteredTasks}
            emptyMessage={
              spaceTasks.length === 0
                ? 'No tasks in this space yet.'
                : 'No tasks match your search or filters.'
            }
          />
        </>
      )}
    </section>
  )
}

export default SpacePage