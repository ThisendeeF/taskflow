import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'

import { useTaskStore } from '../store/taskStore'
import { getSpacePath, validateSpaceName } from '../utils/categories'

function CreateSpacePage() {
  const navigate = useNavigate()
  const spaces = useTaskStore((state) => state.spaces)
  const addSpace = useTaskStore((state) => state.addSpace)

  const [name, setName] = useState('')
  const [touched, setTouched] = useState(false)
  const [actionError, setActionError] = useState('')

  const error = validateSpaceName(name, spaces)
  const visibleError = touched ? error : ''

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTouched(true)
    setActionError('')

    if (error) return

    try {
      const space = addSpace(name)

      navigate(getSpacePath(space), {
        state: { message: 'Space created successfully.' },
      })
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Unable to create space.'
      )
    }
  }

  return (
    <section className="page">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to overview
      </Link>

      <header className="page-header">
        <h1>Create a space</h1>
        <p>Organise your tasks in a space of your own.</p>
      </header>

      {actionError && (
        <p className="action-error" role="alert">{actionError}</p>
      )}

      <form className="task-form space-form" onSubmit={handleCreate} noValidate>
        <div className="form-field">
          <label htmlFor="space-name">Space name *</label>
          <input
            id="space-name"
            type="text"
            placeholder="e.g. Travel Plans"
            value={name}
            required
            onChange={(event) => {
              setName(event.target.value)
              setActionError('')
            }}
            onBlur={() => setTouched(true)}
            aria-invalid={Boolean(visibleError)}
            aria-describedby={visibleError ? 'space-name-error' : 'space-name-hint'}
          />
          <p className="form-hint" id="space-name-hint">
            Choose a unique name with 2 to 30 characters.
          </p>
          {visibleError && (
            <span className="field-error" id="space-name-error" role="alert">
              {visibleError}
            </span>
          )}
        </div>

        <div className="form-actions">
          <Link className="secondary-button" to="/">Cancel</Link>
          <button className="primary-button" type="submit">
            <Plus size={18} aria-hidden="true" />
            Create space
          </button>
        </div>
      </form>
    </section>
  )
}

export default CreateSpacePage
