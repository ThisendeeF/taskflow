
import { useTaskStore } from '../store/taskStore'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import {
  getCompletionPercentage,
  isOverdue,
  isDueToday,
} from '../utils/taskUtils'

import TaskDataStatus from '../components/TaskDataStatus'
import StatCard from '../components/StatCard'
import ProgressBar from '../components/ProgressBar'
import SpaceCard from '../components/SpaceCard'
import TaskList from '../components/TaskList'
import AddTaskButton from '../components/AddTaskButton'

function HomePage() {
  const tasks = useTaskStore((state) => state.tasks)
  const spaces = useTaskStore((state) => state.spaces)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  const pending = tasks.filter(
    (task) => task.status === 'Pending'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const completionPercentage =
    getCompletionPercentage(tasks)

  const focusTasks = tasks
    .filter(
      (task) => isOverdue(task) || isDueToday(task)
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  return (
    <section className="page">
      <header className="page-header page-header-actions">
        <div>
          <h1>Overview</h1>
          <p>Different spaces. One organised life.</p>
        </div>

        <AddTaskButton />
      </header>

      <TaskDataStatus />

      {hasLoaded && (
        <>
          <div className="stats-grid">
            <StatCard
              label="Total tasks"
              value={tasks.length}
            />

            <StatCard
              label="Pending"
              value={pending}
              variant="warning"
            />

            <StatCard
              label="In progress"
              value={inProgress}
              variant="info"
            />

            <StatCard
              label="Completed"
              value={completed}
              variant="success"
            />
          </div>

          <section className="completion-panel">
            <div className="completion-heading">
              <h2>Overall completion</h2>
              <strong>{completionPercentage}%</strong>
            </div>

            <ProgressBar
              percentage={completionPercentage}
              label="Overall task completion"
            />

            <p>
              {completed} of {tasks.length} tasks completed
            </p>
          </section>

          <section className="dashboard-section">
            <div className="space-section-heading">
              <h2>Your spaces</h2>
              <Link className="secondary-button" to="/new-space">
                <Plus size={18} aria-hidden="true" />
                Add space
              </Link>
            </div>

            <div className="spaces-grid">
              {spaces.map((category) => (
                <SpaceCard
                  key={category}
                  category={category}
                  tasks={tasks.filter(
                    (task) => task.category === category
                  )}
                />
              ))}
            </div>
          </section>

          <section className="dashboard-section">
            <h2>Today's Focus</h2>

            <p className="section-description">
              Overdue tasks and tasks due today.
            </p>

            <TaskList
              tasks={focusTasks}
              emptyMessage="You're all caught up! No tasks require immediate attention."
            />
          </section>
        </>
      )}
    </section>
  )
}

export default HomePage
