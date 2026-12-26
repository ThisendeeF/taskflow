
import { useTaskStore } from '../store/taskStore'
import TaskDataStatus from '../components/TaskDataStatus'
import TaskList from '../components/TaskList'

function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

  return (
    <section className="page">
      <header className="page-header">
        <h1>All Tasks</h1>
        <p>Manage tasks from all your spaces.</p>
      </header>

      <TaskDataStatus />

      {hasLoaded && (
        <>
          <p className="list-summary">
            {tasks.length} tasks
          </p>

          <TaskList tasks={tasks} />
        </>
      )}
    </section>
  )
}

export default TasksPage
