import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  clearToastAction,
  type ToastVariant,
} from '@/pages/common-services/slice'

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
  info: 'border-slate-200 bg-white text-slate-800',
}

const Toast = () => {
  const dispatch = useAppDispatch()
  const toastAction = useAppSelector(
    (state) => state['common-services'].toastAction
  )

  const isOpen = Boolean(toastAction?.open && toastAction?.message)
  const variant: ToastVariant = toastAction?.variant ?? 'info'

  useEffect(() => {
    if (!isOpen) return

    const timer = window.setTimeout(() => {
      dispatch(clearToastAction())
    }, 3500)

    return () => window.clearTimeout(timer)
  }, [isOpen, toastAction?.message, toastAction?.variant, dispatch])

  if (!isOpen) return null

  return (
    <div
      className="fixed right-4 bottom-4 z-50 max-w-sm"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-md ${VARIANT_CLASSES[variant]}`}
      >
        <p className="flex-1 font-medium">{toastAction.message}</p>
        <button
          type="button"
          onClick={() => dispatch(clearToastAction())}
          aria-label="Dismiss notification"
          className="rounded p-0.5 opacity-70 hover:opacity-100"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Toast
