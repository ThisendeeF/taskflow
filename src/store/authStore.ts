import { create } from 'zustand'

import type { LoginCredentials } from '../types/auth'
import { login, isValidToken } from '../services/authService'

const TOKEN_KEY = 'task-manager-token'

interface AuthStore {
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null

  signIn: (credentials: LoginCredentials) => Promise<void>
  signOut: () => void
  clearError: () => void
}

const storedToken = sessionStorage.getItem(TOKEN_KEY)

const initialToken = isValidToken(storedToken)
  ? storedToken
  : null

if (!initialToken) {
  sessionStorage.removeItem(TOKEN_KEY)
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  loading: false,
  error: null,

  signIn: async (credentials) => {
    set({
      loading: true,
      error: null,
    })

    try {
      const response = await login(credentials)

      sessionStorage.setItem(TOKEN_KEY, response.token)

      set({
        token: response.token,
        isAuthenticated: true,
        loading: false,
      })
    } catch (err) {
      set({
        token: null,
        isAuthenticated: false,
        loading: false,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to sign in.',
      })
    }
  },

  signOut: () => {
    sessionStorage.removeItem(TOKEN_KEY)

    set({
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    })
  },

  clearError: () => {
    set({ error: null })
  },
}))