import { useLocation } from 'react-router-dom'

import { useTaskStore } from '../store/taskStore'
import { useTaskFilters } from '../hooks/useTaskFilters'

import TaskList from '../components/TaskList'
import TaskDataStatus from '../components/TaskDataStatus'
import AddTaskButton from '../components/AddTaskButton'
import TaskFiltersBar from '../components/TaskFiltersBar'

function TasksPage() {
  const location = useLocation()

  const tasks = useTaskStore((state) => state.tasks)

  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  const {
    filters,
    filteredTasks,
    updateFilter,
    resetFilters,
  } = useTaskFilters(tasks)

  const message =
    typeof location.state?.message === 'string'
      ? location.state.message
      : ''

  return (
    <section className="page">
      <header className="page-header page-header-actions">
        <div>
          <h1>All Tasks</h1>
          <p>Manage tasks from all your spaces.</p>
        </div>

        <AddTaskButton />
      </header>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

      <TaskDataStatus />

      {hasLoaded && (
        <>
          <TaskFiltersBar
            filters={filters}
            onChange={updateFilter}
            onReset={resetFilters}
            totalCount={tasks.length}
            resultCount={filteredTasks.length}
          />

          <TaskList
            tasks={filteredTasks}
            emptyMessage={
              tasks.length === 0
                ? 'No tasks yet. Create your first task.'
                : 'No tasks match your search or filters.'
            }
          />
        </>
      )}
    </section>
  )
}

export default TasksPage