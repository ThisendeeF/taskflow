
export type TaskPriority = 'Low' | 'Medium' | 'High'

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'

export type TaskCategory =
  | 'University'
  | 'Work'
  | 'Personal'
  | 'Health'
  | 'Other'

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
