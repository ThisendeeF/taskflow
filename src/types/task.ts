
export type TaskPriority = 'Low' | 'Medium' | 'High'

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'

// A task belongs to one of the default or user-created spaces.
export type TaskCategory = string

export interface Task {
  id: number
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  category: TaskCategory
  dueDate: string
  createdAt: string
}
export type TaskInput = Omit<Task, 'id' | 'createdAt'>
