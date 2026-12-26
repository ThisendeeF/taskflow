
import { useTaskStore } from '../store/taskStore'

function TaskDataStatus() {
  const loading = useTaskStore((state) => state.loading)
  const error = useTaskStore((state) => state.error)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )
  const loadTasks = useTaskStore(
    (state) => state.loadTasks
  )

  if (error) {
    return (
      <div className="data-message">
        <p role="alert">{error}</p>

        <button
          type="button"
          onClick={() => void loadTasks()}
        >
          Try again
        </button>
      </div>
    )
  }

  if (loading || !hasLoaded) {
    return (
      <p className="data-message" role="status">
        Loading tasks...
      </p>
    )
  }

  return null
}

export default TaskDataStatus
