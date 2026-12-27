import { describe, expect, it, vi } from 'vitest'

import { getTasks } from '../services/taskService'
import { sampleTask } from './fixtures'

describe('getTasks', () => {
  it('retrieves tasks from the JSON endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify([sampleTask]),
        { status: 200 }
      )
    )

    vi.stubGlobal('fetch', fetchMock)

    const result = await getTasks()

    expect(fetchMock).toHaveBeenCalledWith(
      `${import.meta.env.BASE_URL}data/tasks.json`
    )

    expect(result).toEqual([sampleTask])
  })

  it('throws a user-friendly error when the response fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(null, { status: 503 })
      )
    )

    await expect(getTasks()).rejects.toThrow(
      'Failed to load tasks. Please try again.'
    )
  })
})