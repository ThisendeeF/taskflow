import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Navigate,
  useLocation,
} from 'react-router-dom'

import {
  ListChecks,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
} from 'lucide-react'

import { useAuthStore } from '../store/authStore'

function LoginPage() {
  const location = useLocation()

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  )

  const signIn = useAuthStore((state) => state.signIn)
  const loading = useAuthStore((state) => state.loading)
  const error = useAuthStore((state) => state.error)
  const clearError = useAuthStore((state) => state.clearError)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  )

  const passwordValid = password.length >= 8

  const isValid = emailValid && passwordValid

  const requestedPath = location.state?.from

  const destination =
    typeof requestedPath === 'string' &&
    requestedPath.startsWith('/') &&
    !requestedPath.startsWith('//') &&
    requestedPath !== '/login'
      ? requestedPath
      : '/'

  if (isAuthenticated) {
    return <Navigate to={destination} replace />
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (!isValid || loading) return

    await signIn({
      email: email.trim(),
      password,
    })
  }

  return (
    <main className="login-layout">
      <div className="login-art" aria-hidden="true">
        <div className="login-ribbon ribbon-one" />
        <div className="login-ribbon ribbon-two" />
        <div className="login-ribbon ribbon-three" />
      </div>
      <section
        className="login-card"
        aria-labelledby="login-heading"
      >
        <div className="login-brand">
          <div className="login-logo">
            <ListChecks size={30} aria-hidden="true" />
          </div>

          <h1 id="login-heading">My Task Manager</h1>

          <p>Different spaces. One organised life.</p>
        </div>

        <div className="login-intro">
          <h2>Welcome back</h2>
          <p>Sign in to manage your tasks and spaces.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="login-email">
              Email address
            </label>

            <div className="login-input-wrapper">
              <Mail
                className="login-input-icon"
                size={18}
                aria-hidden="true"
              />

              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="student@example.com"
                value={email}
                required
                onChange={(event) => {
                  setEmail(event.target.value)
                  clearError()
                }}
                onBlur={() => setEmailTouched(true)}
                aria-invalid={emailTouched && !emailValid}
                aria-describedby={
                  emailTouched && !emailValid
                    ? 'login-email-error'
                    : undefined
                }
              />
            </div>

            {emailTouched && !emailValid && (
              <span
                className="field-error"
                id="login-email-error"
              >
                Enter a valid email address.
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="login-password">
              Password
            </label>

            <div className="login-input-wrapper">
              <LockKeyhole
                className="login-input-icon"
                size={18}
                aria-hidden="true"
              />

              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                required
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearError()
                }}
                onBlur={() => setPasswordTouched(true)}
                aria-invalid={
                  passwordTouched && !passwordValid
                }
                aria-describedby={
                  passwordTouched && !passwordValid
                    ? 'login-password-error'
                    : undefined
                }
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>

            {passwordTouched && !passwordValid && (
              <span
                className="field-error"
                id="login-password-error"
              >
                Password must contain at least 8 characters.
              </span>
            )}
          </div>

          {error && (
            <p className="action-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-button login-submit"
            disabled={!isValid || loading}
          >
            <LogIn size={18} aria-hidden="true" />

            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="demo-account">
          <h3>Demo account</h3>
          <p>Email: student@example.com</p>
          <p>Password: TaskDemo123</p>
          <small>
            This application uses simulated authentication.
          </small>
        </div>
      </section>
    </main>
  )
}

export default LoginPage