
import { useTaskStore } from '../store/taskStore'
import TaskDataStatus from '../components/TaskDataStatus'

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
        tasks.length === 0 ? (
          <p className="data-message">
            No tasks available.
          </p>
        ) : (
          <ul className="task-preview-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <strong>{task.title}</strong>
                <span>{task.category}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </section>
  )
}

export default TasksPage
