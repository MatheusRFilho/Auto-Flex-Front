import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { removeToast } from '../../store/toast/toastSlice'

export default function ToastContainer() {
  const dispatch = useAppDispatch()
  const toasts = useAppSelector((state) => state.toast.toasts)

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => dispatch(removeToast(toast.id))}
        />
      ))}
    </div>
  )
}

interface ToastItemProps {
  id: string
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

function ToastItem({ message, type, onClose }: ToastItemProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  const bg = type === 'success' ? 'bg-green-600' : 'bg-red-600'

  return (
    <div
      className={`flex items-center gap-3 min-w-72 max-w-sm px-4 py-3 rounded-lg shadow-lg text-white ${bg}`}
      role="alert"
    >
      <span className="flex-1 text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="text-white/80 hover:text-white transition-colors"
        aria-label="Fechar"
      >
        ✕
      </button>
    </div>
  )
}
