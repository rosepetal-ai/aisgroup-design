// reka-ui's NavigationMenu state, for the kit's parts: the open item (`modelValue`, '' when none), the item before it,
// the hover delays, the triggers in DOM order and the viewport the contents go into.
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export interface NavigationMenuContext {
  modelValue: Ref<string>
  previousValue: Ref<string>
  baseId: string
  dir: Ref<'ltr' | 'rtl'>
  orientation: 'horizontal' | 'vertical'
  disableClickTrigger: Ref<boolean>
  disableHoverTrigger: Ref<boolean>
  unmountOnHide: Ref<boolean>
  root: Ref<HTMLElement | undefined>
  viewport: Ref<HTMLElement | undefined>
  indicatorTrack: Ref<HTMLElement | undefined>
  activeTrigger: Ref<HTMLElement | undefined>
  onTriggerEnter: (value: string) => void
  onTriggerLeave: () => void
  onContentEnter: () => void
  onContentLeave: () => void
  onItemSelect: (value: string) => void
  onItemDismiss: () => void
}
export const [useNavigationMenu, provideNavigationMenu] = createContext<NavigationMenuContext>('NavigationMenu')

export interface NavigationMenuItemContext {
  value: string
  contentId: string
  trigger: Ref<HTMLElement | undefined>
  focusProxy: Ref<HTMLElement | undefined>
  wasEscapeClose: Ref<boolean>
  onEntryKeyDown: (side?: 'start' | 'end') => void
  onContentFocusOutside: () => void
  onRootContentClose: () => void
}
export const [useNavigationMenuItem, provideNavigationMenuItem] = createContext<NavigationMenuItemContext>('NavigationMenuItem')

export const LINK_SELECT = 'navigationMenu.linkSelect'
export const ROOT_CONTENT_DISMISS = 'navigationMenu.rootContentDismiss'
export const openState = (open: boolean) => (open ? 'open' : 'closed')
export const triggerId = (base: string, value: string) => `${base}-trigger-${value}`
export const contentId = (base: string, value: string) => `${base}-content-${value}`

/** The triggers and links of the menu, in DOM order (reka-ui's collection). */
export const items = (root: HTMLElement | undefined) => [...(root?.querySelectorAll<HTMLElement>('[data-reka-collection-item]') ?? [])]

/** Every element inside `root` a keyboard reaches, as reka-ui's getTabbableCandidates. */
export function tabbables(root: HTMLElement): HTMLElement[] {
  const nodes: HTMLElement[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (node) => {
      const el = node as HTMLElement & { disabled?: boolean; type?: string }
      if ((el.tagName === 'INPUT' && el.type === 'hidden') || el.disabled || el.hidden) return NodeFilter.FILTER_SKIP
      return el.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
    },
  })
  while (walker.nextNode()) nodes.push(walker.currentNode as HTMLElement)
  return nodes
}

export function focusFirst(candidates: HTMLElement[]) {
  const before = document.activeElement
  return candidates.some((c) => {
    if (c === before) return true
    c.focus()
    return document.activeElement !== before
  })
}

/** Takes elements out of the tab order and returns how to put them back. */
export function removeFromTabOrder(candidates: HTMLElement[]) {
  candidates.forEach((c) => {
    c.dataset.tabindex = c.getAttribute('tabindex') || ''
    c.setAttribute('tabindex', '-1')
  })
  return () =>
    candidates.forEach((c) => {
      const prev = c.dataset.tabindex as string
      if (prev) c.setAttribute('tabindex', prev)
      else c.removeAttribute('tabindex')
      delete c.dataset.tabindex
    })
}

/** reka-ui's useArrowNavigation (no loop): the arrows, Home and End move between `list`. */
export function arrowTarget(e: KeyboardEvent, current: Element | null, list: HTMLElement[], dir: 'ltr' | 'rtl' = 'ltr') {
  const i = list.indexOf(current as HTMLElement)
  if (i < 0) return null
  const next = (e.key === 'ArrowRight' && dir === 'ltr') || (e.key === 'ArrowLeft' && dir === 'rtl') || e.key === 'ArrowDown'
  const prev = (e.key === 'ArrowLeft' && dir === 'ltr') || (e.key === 'ArrowRight' && dir === 'rtl') || e.key === 'ArrowUp'
  if (e.key === 'Home') return list[0] ?? null
  if (e.key === 'End') return list[list.length - 1] ?? null
  if (next) return list[i + 1] ?? null
  if (prev) return list[i - 1] ?? null
  return null
}
