
import { useTaskStore } from '../store/taskStore'
import TaskDataStatus from '../components/TaskDataStatus'

function HomePage() {
  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  return (
    <section className="page">
      <header className="page-header">
        <h1>Overview</h1>
        <p>Different spaces. One organised life.</p>
      </header>

      <TaskDataStatus />

      {hasLoaded && (
        <div className="data-message">
          {tasks.length} tasks across your spaces
        </div>
      )}
    </section>
  )
}

export default HomePage
