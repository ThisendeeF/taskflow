import { useState } from 'react'

import type { Task } from '../types/task'
import type { TaskFilters } from '../types/taskFilters'

import { defaultTaskFilters } from '../types/taskFilters'
import { filterTasks } from '../utils/filterTasks'

export function useTaskFilters(tasks: Task[]) {
  const [filters, setFilters] = useState<TaskFilters>(
    defaultTaskFilters
  )

  const filteredTasks = filterTasks(tasks, filters)

  function updateFilter<K extends keyof TaskFilters>(
    field: K,
    value: TaskFilters[K]
  ) {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  function resetFilters() {
    setFilters({ ...defaultTaskFilters })
  }

  return {
    filters,
    filteredTasks,
    updateFilter,
    resetFilters,
  }
}