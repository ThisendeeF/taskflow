import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import TaskCard from '../components/TaskCard'
import { sampleTask } from './fixtures'

describe('TaskCard', () => {
  it('displays the supplied task and links to its detail route', () => {
    render(
      <MemoryRouter>
        <TaskCard task={sampleTask} />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('link', { name: sampleTask.title })
    ).toHaveAttribute('href', '/tasks/1')

    expect(
      screen.getByText(sampleTask.description)
    ).toBeInTheDocument()

    expect(screen.getByText('High priority'))
      .toBeInTheDocument()

    expect(screen.getByText('Pending'))
      .toBeInTheDocument()

    expect(screen.getByText('Personal'))
      .toBeInTheDocument()
  })
})