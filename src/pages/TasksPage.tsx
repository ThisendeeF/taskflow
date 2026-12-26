
import { useTaskStore } from '../store/taskStore'
import TaskDataStatus from '../components/TaskDataStatus'
import TaskList from '../components/TaskList'
import AddTaskButton from '../components/AddTaskButton'

function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks)
  const hasLoaded = useTaskStore(
    (state) => state.hasLoaded
  )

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
