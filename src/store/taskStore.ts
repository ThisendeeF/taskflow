
import { create } from 'zustand'
import type { Task } from '../types/task'
import { getTasks } from '../services/taskService'

interface TaskStore {
  tasks: Task[]
  loading: boolean
  error: string | null
  hasLoaded: boolean
  loadTasks: () => Promise<void>
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  hasLoaded: false,

  loadTasks: async () => {
    if (get().loading || get().hasLoaded) {
      return
    }

    set({
      loading: true,
      error: null,
    })

    try {
      const tasks = await getTasks()

      set({
        tasks,
        loading: false,
        hasLoaded: true,
      })
    } catch (err) {
      set({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to load tasks.',
        loading: false,
      })
    }
  },
}))
