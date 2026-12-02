// What the kit's overlays share: the open state of a root (v-model:open or defaultOpen), the dialog context its
// trigger, content, title and close read, and reka-ui's events on PrimeVue's overlays (Escape, a click outside, the
// focus on open), so they can be prevented as in ours.
import { computed, onBeforeUnmount, ref, watch, type Ref } from 'vue'
import { createContext } from './primitive'

let next = 0
export const uid = (prefix: string) => `${prefix}-${++next}`

/** `open` with v-model:open, or on its own from `defaultOpen`. */
export function useOpen(props: { open?: boolean; defaultOpen?: boolean }, emit: (e: 'update:open', v: boolean) => void) {
  const inner = ref(props.defaultOpen ?? false)
  const open = computed(() => props.open ?? inner.value)
  const setOpen = (v: boolean) => {
    inner.value = v
    emit('update:open', v)
  }
  return { open, setOpen }
}

export interface DialogContext {
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  modal: Ref<boolean>
  role: 'dialog' | 'alertdialog'
  contentId: string
  titleId: string
  descriptionId: string
}
export const [useDialog, provideDialog] = createContext<DialogContext>(['AisDialog', 'AisSheet', 'AisAlertDialog'])

/** The first element a keyboard reaches inside `root`. */
export const firstTabbable = (root: Element | null | undefined) =>
  root?.querySelector<HTMLElement>(
    'button:not([disabled]), [href], input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  ) ?? null

type Emit = (event: 'escapeKeyDown' | 'pointerDownOutside' | 'interactOutside' | 'openAutoFocus' | 'closeAutoFocus', e: Event) => void

/**
 * reka-ui's behaviour on a PrimeVue overlay: Escape closes it unless escapeKeyDown is prevented, a click outside
 * (on the mask) closes it unless `dismissable` is false or pointerDownOutside is prevented, and on open the first
 * element a keyboard reaches takes the focus unless openAutoFocus is prevented.
 */
export function useDismiss(open: Ref<boolean>, close: () => void, emit: Emit, { dismissable = true } = {}) {
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !open.value) return
    emit('escapeKeyDown', e)
    if (!e.defaultPrevented) close()
  }
  watch(open, (v) => (v ? document.addEventListener('keydown', onKey) : document.removeEventListener('keydown', onKey)), { immediate: true })
  onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
  const onMask = (e: MouseEvent) => {
    if (e.target !== e.currentTarget) return
    emit('pointerDownOutside', e)
    emit('interactOutside', e)
    if (dismissable && !e.defaultPrevented) close()
  }
  // the focus stays inside while it is open, as reka-ui's trapped FocusScope; another layer opened from it (a select's
  // list, a menu, a popover: portalled to the body) may take it
  let scope: Element | null | undefined
  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as Element | null
    if (!open.value || !scope || !target || scope.contains(target)) return
    if (target.closest('[data-slot$="-content"], [role=listbox], [role=menu], [role=dialog], [role=alertdialog]')) return
    ;(firstTabbable(scope) ?? (scope as HTMLElement)).focus({ preventScroll: true })
  }
  watch(open, (v) => (v ? document.addEventListener('focusin', onFocusIn) : document.removeEventListener('focusin', onFocusIn)), { immediate: true })
  onBeforeUnmount(() => document.removeEventListener('focusin', onFocusIn))
  const onShown = (content: Element | null | undefined) => {
    scope = content
    const e = new Event('openAutoFocus', { cancelable: true })
    emit('openAutoFocus', e)
    if (!e.defaultPrevented) (firstTabbable(content) ?? (content as HTMLElement | null))?.focus({ preventScroll: true })
  }
  const onHidden = () => emit('closeAutoFocus', new Event('closeAutoFocus', { cancelable: true }))
  return { onMask, onShown, onHidden }
}
