import * as React from 'react'

export type ToastItem = {
  id?: string | number
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  [key: string]: any
}

const ToastContext = React.createContext<{
  toasts: ToastItem[]
  toast: (item: ToastItem) => void
  dismiss: (id: string | number) => void
}>({ toasts: [], toast: () => {}, dismiss: () => {} })

export function ToastProviderInternal({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])

  const toast = React.useCallback((item: ToastItem) => {
    const id = item.id ?? Date.now()
    setToasts((prev) => [...prev, { ...item, id }])
  }, [])

  const dismiss = React.useCallback((id: string | number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const value = React.useMemo(() => ({ toasts, toast, dismiss }), [toasts, toast, dismiss])

  return React.createElement(ToastContext.Provider, { value }, children as any)
}

export function useToast() {
  return React.useContext(ToastContext)
}
