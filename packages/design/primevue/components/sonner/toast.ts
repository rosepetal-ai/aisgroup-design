// The package's toast(), from vue-sonner, on PrimeVue's ToastService: toast('Copied'), toast.success(title,
// { description }), toast.error, toast.warning, toast.info, toast.loading, toast.dismiss(id). AisToaster shows them;
// a PrimeVue useToast().add() in the same app shows the same way.
// @ts-expect-error PrimeVue ships no types for its toast bus
import ToastEventBus from 'primevue/toasteventbus'

export type AisToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading'
export interface AisToastOptions {
  id?: string | number
  description?: string
  /** ms on screen; Infinity keeps it until closed (vue-sonner's default is 4000) */
  duration?: number
  closeButton?: boolean
}
export interface AisToastMessage {
  id: string | number
  severity: string
  summary: string
  detail?: string
  life?: number
  closable?: boolean
  type: AisToastType
}

const SEVERITY: Record<AisToastType, string> = { default: 'secondary', success: 'success', error: 'error', warning: 'warn', info: 'info', loading: 'secondary' }
let next = 1

function show(type: AisToastType, title: string, options: AisToastOptions = {}) {
  const id = options.id ?? `ais-toast-${next++}`
  if (options.id != null) ToastEventBus.emit('remove', { id })
  const duration = options.duration ?? (type === 'loading' ? Infinity : 4000)
  const message: AisToastMessage = {
    id,
    type,
    severity: SEVERITY[type],
    summary: title,
    detail: options.description,
    life: Number.isFinite(duration) ? duration : undefined,
    closable: options.closeButton ?? true,
  }
  ToastEventBus.emit('add', message)
  return id
}

export const toast = Object.assign((title: string, options?: AisToastOptions) => show('default', title, options), {
  message: (title: string, options?: AisToastOptions) => show('default', title, options),
  success: (title: string, options?: AisToastOptions) => show('success', title, options),
  error: (title: string, options?: AisToastOptions) => show('error', title, options),
  warning: (title: string, options?: AisToastOptions) => show('warning', title, options),
  info: (title: string, options?: AisToastOptions) => show('info', title, options),
  loading: (title: string, options?: AisToastOptions) => show('loading', title, options),
  dismiss: (id?: string | number) => (id == null ? ToastEventBus.emit('remove-all-groups') : ToastEventBus.emit('remove', { id })),
})
