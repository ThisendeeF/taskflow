import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Clear rendered components and restore mocks between tests.
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})