import type { Task, TaskInput } from '../types/task'

export const sampleInput: TaskInput = {
  title: 'Book train ticket',
  description: 'Book the train ticket for the weekend trip.',
  category: 'Personal',
  priority: 'High',
  status: 'Pending',
  dueDate: '2027-01-05',
}

export const sampleTask: Task = {
  ...sampleInput,
  id: 1,
  createdAt: '2026-12-20',
}