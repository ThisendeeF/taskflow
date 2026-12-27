import type {
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from './task'

export type TaskSortOption =
  | 'default'
  | 'due-date'
  | 'priority'
  | 'newest'
  | 'oldest'
  | 'title'

export interface TaskFilters {
  search: string
  category: TaskCategory // 'All' means no workspace filter.
  priority: TaskPriority | 'All'
  status: TaskStatus | 'All'
  sortBy: TaskSortOption
}

export const defaultTaskFilters: TaskFilters = {
  search: '',
  category: 'All',
  priority: 'All',
  status: 'All',
  sortBy: 'default',
}