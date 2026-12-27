import { describe, expect, it } from 'vitest'

import type { Task } from '../types/task'
import { defaultTaskFilters } from '../types/taskFilters'
import { filterTasks } from '../utils/filterTasks'
import { sampleTask } from './fixtures'

const tasks: Task[] = [
  {
    ...sampleTask,
    category: 'Travel Plans',
  },
  {
    ...sampleTask,
    id: 2,
    category: 'Work',
    title: 'Book meeting',
  },
  {
    ...sampleTask,
    id: 3,
    category: 'Travel Plans',
    priority: 'Low',
    title: 'Pack suitcase',
  },
]

describe('filterTasks', () => {
  it('combines case-insensitive search, workspace and priority filters', () => {
    const result = filterTasks(tasks, {
      ...defaultTaskFilters,
      search: 'BOOK',
      category: 'Travel Plans',
      priority: 'High',
    })

    expect(result.map((task) => task.id))
      .toEqual([1])
  })

  it('sorts newest tasks first without changing the original array', () => {
    const result = filterTasks(tasks, {
      ...defaultTaskFilters,
      sortBy: 'newest',
    })

    expect(result.map((task) => task.id))
      .toEqual([3, 2, 1])

    expect(tasks.map((task) => task.id))
      .toEqual([1, 2, 3])
  })
})