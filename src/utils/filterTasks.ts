import type { Task, TaskPriority } from '../types/task'
import type { TaskFilters } from '../types/taskFilters'

const priorityOrder: Record<TaskPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
}

export function filterTasks(
  tasks: Task[],
  filters: TaskFilters
): Task[] {
  const search = filters.search.trim().toLowerCase()

  const results = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)

    const matchesCategory =
      filters.category === 'All' ||
      task.category === filters.category

    const matchesPriority =
      filters.priority === 'All' ||
      task.priority === filters.priority

    const matchesStatus =
      filters.status === 'All' ||
      task.status === filters.status

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPriority &&
      matchesStatus
    )
  })

  switch (filters.sortBy) {
    case 'due-date':
      return results.sort((a, b) =>
        a.dueDate.localeCompare(b.dueDate)
      )

    case 'priority':
      return results.sort(
        (a, b) =>
          priorityOrder[b.priority] -
          priorityOrder[a.priority]
      )

    case 'newest':
      return results.sort(
        (a, b) =>
          b.createdAt.localeCompare(a.createdAt) ||
          b.id - a.id
      )
    
    case 'oldest':
        return results.sort(
            (a, b) =>
            a.createdAt.localeCompare(b.createdAt) ||
            a.id - b.id
    ) 

    case 'title':
      return results.sort((a, b) =>
        a.title.localeCompare(b.title)
      )

    default:
      return results
  }
}