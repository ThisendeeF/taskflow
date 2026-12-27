import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Task, TaskInput } from '../types/task'
import { getTasks } from '../services/taskService'
import { getTodayDate } from '../utils/taskUtils'

interface TaskStore {
  tasks: Task[]
  loading: boolean
  error: string | null
  hasLoaded: boolean

  loadTasks: () => Promise<void>
  addTask: (input: TaskInput) => Task
  updateTask: (id: number, input: TaskInput) => void
  deleteTask: (id: number) => void
  completeTask: (id: number) => void
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      loading: false,
      error: null,
      hasLoaded: false,

      loadTasks: async () => {
        if (get().loading || get().hasLoaded) return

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

      addTask: (input) => {
        const tasks = get().tasks

        const nextId =
          Math.max(0, ...tasks.map((task) => task.id)) + 1

        const newTask: Task = {
          ...input,
          id: nextId,
          createdAt: getTodayDate(),
        }

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }))

        return newTask
      },

      updateTask: (id, input) => {
        if (!get().tasks.some((task) => task.id === id)) {
          throw new Error('Task not found.')
        }

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...input }
              : task
          ),
        }))
      },

      deleteTask: (id) => {
        if (!get().tasks.some((task) => task.id === id)) {
          throw new Error('Task not found.')
        }

        set((state) => ({
          tasks: state.tasks.filter(
            (task) => task.id !== id
          ),
        }))
      },

      completeTask: (id) => {
        if (!get().tasks.some((task) => task.id === id)) {
          throw new Error('Task not found.')
        }

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: 'Completed' }
              : task
          ),
        }))
      },
    }),

    {
      name: 'task-manager-storage',

      partialize: (state) => ({
        tasks: state.tasks,
        hasLoaded: state.hasLoaded,
      }),
    }
  )
)