import { useState, useCallback } from 'react'
import Toast from './Toast'
import '../styles/ToastContainer.css'

export function useToast() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type, duration }])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showSuccess = useCallback((message) => addToast(message, 'success', 3000), [addToast])
  const showError = useCallback((message) => addToast(message, 'error', 4000), [addToast])
  const showWarning = useCallback((message) => addToast(message, 'warning', 3000), [addToast])
  const showInfo = useCallback((message) => addToast(message, 'info', 3000), [addToast])

  return { toasts, addToast, removeToast, showSuccess, showError, showWarning, showInfo }
}

export default function ToastContainer({ toasts, onRemoveToast }) {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => onRemoveToast(toast.id)}
        />
      ))}
    </div>
  )
}
