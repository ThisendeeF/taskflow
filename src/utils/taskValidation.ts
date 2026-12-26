
import type { TaskInput } from '../types/task'
import { categories } from './categories'

export type TaskFormErrors = Partial<
  Record<keyof TaskInput, string>
>

export function validateTask(
  input: TaskInput
): TaskFormErrors {
  const errors: TaskFormErrors = {}

  const title = input.title.trim()
  const description = input.description.trim()

  if (title.length < 3) {
    errors.title =
      'Title must contain at least 3 characters.'
  } else if (title.length > 80) {
    errors.title =
      'Title cannot exceed 80 characters.'
  }

  if (description.length < 10) {
    errors.description =
      'Description must contain at least 10 characters.'
  } else if (description.length > 500) {
    errors.description =
      'Description cannot exceed 500 characters.'
  }

  if (!categories.includes(input.category)) {
    errors.category = 'Select a valid workspace.'
  }

  if (!['Low', 'Medium', 'High'].includes(input.priority)) {
    errors.priority = 'Select a valid priority.'
  }

  if (
    !['Pending', 'In Progress', 'Completed'].includes(
      input.status
    )
  ) {
    errors.status = 'Select a valid status.'
  }

  if (!input.dueDate) {
    errors.dueDate = 'Due date is required.'
  } else {
    const date = new Date(`${input.dueDate}T00:00:00Z`)

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== input.dueDate
    ) {
      errors.dueDate = 'Enter a valid due date.'
    }
  }

  return errors
}
