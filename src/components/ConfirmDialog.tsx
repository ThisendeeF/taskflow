import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-description"
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
    >
      <div className="dialog-icon">
        <Trash2 size={24} aria-hidden="true" />
      </div>

      <h2 id="confirm-title">{title}</h2>

      <p id="confirm-description">{message}</p>

      <div className="dialog-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
          autoFocus
        >
          Cancel
        </button>

        <button
          type="button"
          className="danger-button"
          onClick={onConfirm}
        >
          <Trash2 size={17} aria-hidden="true" />
          Delete task
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog