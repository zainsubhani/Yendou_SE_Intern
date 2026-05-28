import { useEffect } from 'react'

type ToastProps = {
  count: number | null
  onClose: () => void
}

export function Toast({ count, onClose }: ToastProps) {
  useEffect(() => {
    if (count === null) {
      return
    }

    const timeoutId = window.setTimeout(onClose, 2600)

    return () => window.clearTimeout(timeoutId)
  }, [count, onClose])

  if (count === null) {
    return null
  }

  return (
    <div className="toast-viewport" aria-live="polite" aria-atomic="true">
      <div className="toast" role="status">
        <svg className="toast-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="m8 12.25 2.6 2.6L16.5 9"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
        </svg>
        <div className="toast-copy">
          <span className="toast-title">Incremented</span>
          <span className="toast-message">Counter is now {count}</span>
        </div>
      </div>
    </div>
  )
}
