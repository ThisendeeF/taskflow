import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import TaskForm from '../components/TaskForm'
import { useTaskStore } from '../store/taskStore'
import { sampleInput } from './fixtures'

describe('TaskForm', () => {
  beforeEach(() => {
    useTaskStore.setState(
      useTaskStore.getInitialState(),
      true
    )
    localStorage.clear()
  })

  it('prevents submission and shows a field error for an invalid title', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <MemoryRouter>
        <TaskForm
          initialValues={{ ...sampleInput, title: '' }}
          submitLabel="Create task"
          cancelPath="/tasks"
          onSubmit={onSubmit}
        />
      </MemoryRouter>
    )

    const title = screen.getByLabelText(/task title/i)

    const submit = screen.getByRole('button', {
      name: 'Create task',
    })

    expect(submit).toBeDisabled()

    await user.type(title, 'ab')
    await user.tab()

    expect(
      screen.getByText(
        'Title must contain at least 3 characters.'
      )
    ).toBeInTheDocument()

    expect(title).toHaveAttribute('aria-invalid', 'true')
    expect(submit).toBeDisabled()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('pre-populates an edit form and submits a task in a custom space', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    useTaskStore.getState().addSpace('Travel Plans')

    render(
      <MemoryRouter>
        <TaskForm
          initialValues={sampleInput}
          submitLabel="Save changes"
          cancelPath="/tasks"
          onSubmit={onSubmit}
        />
      </MemoryRouter>
    )

    expect(screen.getByLabelText(/task title/i))
      .toHaveValue(sampleInput.title)

    expect(screen.getByLabelText(/description/i))
      .toHaveValue(sampleInput.description)

    expect(screen.getByLabelText(/workspace/i))
      .toHaveValue('Personal')

    await user.selectOptions(
      screen.getByLabelText(/workspace/i),
      'Travel Plans'
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Save changes',
      })
    )

    expect(onSubmit).toHaveBeenCalledOnce()

    expect(onSubmit).toHaveBeenCalledWith({
      ...sampleInput,
      category: 'Travel Plans',
    })
  })
})