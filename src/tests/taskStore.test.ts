import { beforeEach, describe, expect, it } from 'vitest'

import { useTaskStore } from '../store/taskStore'
import { defaultCategories } from '../utils/categories'
import { sampleInput } from './fixtures'

describe('Task store', () => {
  beforeEach(() => {
    useTaskStore.setState(
      useTaskStore.getInitialState(),
      true
    )

    localStorage.clear()
  })

  it('creates a trimmed workspace and persists it to localStorage', () => {
    const name = useTaskStore.getState()
      .addSpace('  Travel Plans  ')

    expect(name).toBe('Travel Plans')

    expect(useTaskStore.getState().spaces).toEqual([
      ...defaultCategories,
      'Travel Plans',
    ])

    const saved = localStorage.getItem(
      'task-manager-storage'
    )

    expect(saved).not.toBeNull()
    expect(saved).toContain('Travel Plans')
  })

  it('rejects duplicate and reserved workspace names', () => {
    expect(() =>
      useTaskStore.getState().addSpace('university')
    ).toThrow('already exists')

    expect(() =>
      useTaskStore.getState().addSpace('All')
    ).toThrow('reserved')

    expect(useTaskStore.getState().spaces)
      .toEqual(defaultCategories)
  })

  it('creates, updates, completes and deletes a task without replacing other data', () => {
    const store = useTaskStore.getState()

    const first = store.addTask(sampleInput)

    store.addSpace('Travel Plans')

    const second = store.addTask({
      ...sampleInput,
      category: 'Travel Plans',
    })

    expect(useTaskStore.getState().tasks)
      .toHaveLength(2)

    store.updateTask(second.id, {
      ...sampleInput,
      category: 'Work',
    })

    store.completeTask(second.id)

    expect(
      useTaskStore.getState().tasks.find(
        (task) => task.id === second.id
      )
    ).toMatchObject({
      category: 'Work',
      status: 'Completed',
    })

    store.deleteTask(second.id)

    expect(useTaskStore.getState().tasks)
      .toEqual([first])
  })
})