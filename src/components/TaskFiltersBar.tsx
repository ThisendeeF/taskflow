import {
  Search,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import type {
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from '../types/task'

import type {
  TaskFilters,
  TaskSortOption,
} from '../types/taskFilters'

import { categories } from '../utils/categories'
import { useState } from 'react'

interface TaskFiltersBarProps {
  filters: TaskFilters

  onChange: <K extends keyof TaskFilters>(
    field: K,
    value: TaskFilters[K]
  ) => void

  onReset: () => void
  totalCount: number
  resultCount: number
  showCategory?: boolean
}

function TaskFiltersBar({
  filters,
  onChange,
  onReset,
  totalCount,
  resultCount,
  showCategory = true,
}: TaskFiltersBarProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    const activeFilterCount = [
    filters.status !== 'All',
    filters.priority !== 'All',
    filters.category !== 'All',
    filters.sortBy !== 'default',
    ].filter(Boolean).length
    
  return (
    <section
      className="filters-panel"
      aria-label="Task search and filters"
    >
        <div className="filters-topbar">
        <div className="form-field">
            <label htmlFor="task-search">
            Search tasks
            </label>

            <div className="search-wrapper">
            <Search
                size={19}
                className="search-icon"
                aria-hidden="true"
            />

            <input
                id="task-search"
                type="search"
                placeholder="Search titles or descriptions..."
                value={filters.search}
                onChange={(event) =>
                onChange('search', event.target.value)
                }
            />
            </div>
        </div>
        </div>
        <button
            type="button"
            className="filter-toggle-button"
            aria-expanded={isExpanded}
            aria-controls="advanced-filters"
            onClick={() => setIsExpanded((previous) => !previous)}
            >
            <SlidersHorizontal size={18} aria-hidden="true" />

            Filter & sort

            {activeFilterCount > 0 && (
                <span className="active-filter-count">
                {activeFilterCount}
                </span>
            )}

            {isExpanded ? (
                <ChevronUp size={16} aria-hidden="true" />
            ) : (
                <ChevronDown size={16} aria-hidden="true" />
            )}
        </button>

    <div id="advanced-filters" hidden={!isExpanded}>

        <div className="filters-grid">
            <div className="form-field">
            <label htmlFor="filter-status">Status</label>

            <select
                id="filter-status"
                value={filters.status}
                onChange={(event) =>
                onChange(
                    'status',
                    event.target.value as TaskStatus | 'All'
                )
                }
            >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">
                In Progress
                </option>
                <option value="Completed">Completed</option>
            </select>
            </div>

            <div className="form-field">
            <label htmlFor="filter-priority">
                Priority
            </label>

            <select
                id="filter-priority"
                value={filters.priority}
                onChange={(event) =>
                onChange(
                    'priority',
                    event.target.value as TaskPriority | 'All'
                )
                }
            >
                <option value="All">All priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
            </div>

            {showCategory && (
            <div className="form-field">
                <label htmlFor="filter-category">
                Workspace
                </label>

                <select
                id="filter-category"
                value={filters.category}
                onChange={(event) =>
                    onChange(
                    'category',
                    event.target.value as TaskCategory | 'All'
                    )
                }
                >
                <option value="All">All spaces</option>

                {categories.map((category) => (
                    <option
                    key={category}
                    value={category}
                    >
                    {category}
                    </option>
                ))}
                </select>
            </div>
            )}

            <div className="form-field">
            <label htmlFor="filter-sort">Sort by</label>

            <select
                id="filter-sort"
                value={filters.sortBy}
                onChange={(event) =>
                    onChange(
                    'sortBy',
                    event.target.value as TaskSortOption
                    )
                }
                >
                <option value="default">
                    Default order
                </option>

                <option value="due-date">
                    Earliest due date
                </option>

                <option value="priority">
                    Highest priority
                </option>

                <option value="newest">
                    Date created (newest first)
                </option>

                <option value="oldest">
                    Date created (oldest first)
                </option>

                <option value="title">
                    Title A-Z
                </option>
                </select>
            </div>
        </div>
      </div>

      <div className="filters-footer">
        <p role="status">
          Showing {resultCount} of {totalCount} tasks
        </p>

        <button
          type="button"
          className="reset-filters-button"
          onClick={onReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset filters
        </button>
      </div>
    </section>
  )
}

export default TaskFiltersBar