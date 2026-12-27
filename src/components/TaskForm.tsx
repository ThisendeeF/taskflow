
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import type {
  TaskInput,
  TaskPriority,
  TaskStatus,
} from '../types/task'

import { useTaskStore } from '../store/taskStore'
import { validateTask } from '../utils/taskValidation'

interface TaskFormProps {
  initialValues: TaskInput
  submitLabel: string
  cancelPath: string
  onSubmit: (input: TaskInput) => void
}

function TaskForm({
  initialValues,
  submitLabel,
  cancelPath,
  onSubmit,
}: TaskFormProps) {
  const spaces = useTaskStore((state) => state.spaces)
  const [values, setValues] = useState(initialValues)

  const [touched, setTouched] = useState<
    Partial<Record<keyof TaskInput, boolean>>
  >({})

  const errors = validateTask(values, spaces)
  const isValid = Object.keys(errors).length === 0

  function updateField<K extends keyof TaskInput>(
    field: K,
    value: TaskInput[K]
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  function markTouched(field: keyof TaskInput) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }))
  }

  function showError(field: keyof TaskInput) {
    return touched[field] ? errors[field] : undefined
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isValid) {
      return
    }

    onSubmit({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
    })
  }

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <p className="form-instructions">
        All fields marked with * are required.
      </p>

      <div className="form-field">
        <label htmlFor="task-title">
          Task title *
        </label>

        <input
          id="task-title"
          type="text"
          value={values.title}
          placeholder="What do you need to do?"
          required
          onChange={(event) =>
            updateField('title', event.target.value)
          }
          onBlur={() => markTouched('title')}
          aria-invalid={Boolean(showError('title'))}
          aria-describedby={
            showError('title') ? 'title-error' : undefined
          }
        />

        {showError('title') && (
          <span className="field-error" id="title-error">
            {showError('title')}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="task-description">
          Description *
        </label>

        <textarea
          id="task-description"
          rows={5}
          value={values.description}
          placeholder="Add more information about this task..."
          required
          onChange={(event) =>
            updateField('description', event.target.value)
          }
          onBlur={() => markTouched('description')}
          aria-invalid={Boolean(showError('description'))}
          aria-describedby={
            showError('description')
              ? 'description-error'
              : undefined
          }
        />

        <span className="character-count">
          {values.description.length}/500 characters
        </span>

        {showError('description') && (
          <span
            className="field-error"
            id="description-error"
          >
            {showError('description')}
          </span>
        )}
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="task-category">
            Workspace *
          </label>

          <select
            id="task-category"
            value={values.category}
            required
            onChange={(event) =>
              updateField(
                'category',
                event.target.value
              )
            }
          >
            {spaces.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-priority">
            Priority *
          </label>

          <select
            id="task-priority"
            value={values.priority}
            required
            onChange={(event) =>
              updateField(
                'priority',
                event.target.value as TaskPriority
              )
            }
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-status">
            Status *
          </label>

          <select
            id="task-status"
            value={values.status}
            required
            onChange={(event) =>
              updateField(
                'status',
                event.target.value as TaskStatus
              )
            }
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">
              In Progress
            </option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-due-date">
            Due date *
          </label>

          <input
            id="task-due-date"
            type="date"
            value={values.dueDate}
            required
            onChange={(event) =>
              updateField('dueDate', event.target.value)
            }
            onBlur={() => markTouched('dueDate')}
            aria-invalid={Boolean(showError('dueDate'))}
            aria-describedby={
              showError('dueDate')
                ? 'due-date-error'
                : undefined
            }
          />

          {showError('dueDate') && (
            <span
              className="field-error"
              id="due-date-error"
            >
              {showError('dueDate')}
            </span>
          )}
        </div>
      </div>

      {!isValid && (
        <p className="form-hint">
          Complete all required fields correctly to continue.
        </p>
      )}

      <div className="form-actions">
        <Link className="secondary-button" to={cancelPath}>
          Cancel
        </Link>

        <button
          className="primary-button"
          type="submit"
          disabled={!isValid}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default TaskForm
