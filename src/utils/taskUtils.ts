
import type { Task } from '../types/task'

export function getCompletionPercentage(
  tasks: Task[]
): number {
  if (tasks.length === 0) {
    return 0
  }

  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  return Math.round((completed / tasks.length) * 100)
}

export function getTodayDate(): string {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function isOverdue(task: Task): boolean {
  return (
    task.status !== 'Completed' &&
    task.dueDate < getTodayDate()
  )
}

export function isDueToday(task: Task): boolean {
  return (
    task.status !== 'Completed' &&
    task.dueDate === getTodayDate()
  )
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    'en-GB',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
  )
}
