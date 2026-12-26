
import type { Task } from '../types/task'
import TaskCard from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  emptyMessage?: string
}

function TaskList({
  tasks,
  emptyMessage = 'No tasks available.',
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="data-message">
        {emptyMessage}
      </p>
    )
  }

  return (
    <ul className="task-grid">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard task={task} />
        </li>
      ))}
    </ul>
  )
}

export default TaskList
