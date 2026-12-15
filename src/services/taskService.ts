
import type { Task } from '../types/task'

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(TASKS_URL)

  if (!response.ok) {
    throw new Error('Failed to load tasks. Please try again.')
  }

  const tasks: Task[] = await response.json()

  return tasks
}
