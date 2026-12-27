import type { TaskCategory } from '../types/task'

// These spaces are available when the application is first opened.
export const defaultCategories: TaskCategory[] = [
  'University',
  'Work',
  'Personal',
  'Health',
  'Other',
]

// Encode the name so spaces such as "Travel Plans" work in URLs.
export function getSpacePath(category: TaskCategory): string {
  return `/spaces/${encodeURIComponent(category.toLowerCase())}`
}

export function normalizeSpaceName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

export function validateSpaceName(
  name: string,
  spaces: TaskCategory[]
): string {
  const normalizedName = normalizeSpaceName(name)

  if (normalizedName.length < 2 || normalizedName.length > 30) {
    return 'Space name must contain 2 to 30 characters.'
  }

  if (!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} -]*$/u.test(normalizedName)) {
    return 'Use letters, numbers, spaces or hyphens.'
  }

  if (normalizedName.toLowerCase() === 'all') {
    return 'Choose another name. All is reserved for task filtering.'
  }

  if (spaces.some((space) => space.toLowerCase() === normalizedName.toLowerCase())) {
    return 'A space with this name already exists.'
  }

  return ''
}
