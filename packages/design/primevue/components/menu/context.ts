// The menus of the kit (DropdownMenu and ContextMenu share one implementation, as reka-ui's): which kind of menu it is
// (its data-slot names and class lists), its open state and its trigger; a sub-menu's own; a radio group's value.
import type { Ref } from 'vue'
import { classes } from '../classes'
import { createContext } from '../primitive'

export type MenuKind = 'dropdown-menu' | 'context-menu'
export const [useMenu, provideMenu] = createContext<{
  kind: MenuKind
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<Element | { getBoundingClientRect(): DOMRect } | undefined>
  contentId: string
  /** how it opened: from the keyboard the first item takes the focus */
  viaKeyboard: Ref<boolean>
}>(['AisDropdownMenu', 'AisContextMenu'])
export const [useMenuSub, provideMenuSub] = createContext<{ open: Ref<boolean>; setOpen: (v: boolean) => void; trigger: Ref<HTMLElement | undefined> }>('AisDropdownMenuSub')
export const [useMenuRadio, provideMenuRadio] = createContext<{ value: Ref<unknown>; update: (v: unknown) => void }>('AisDropdownMenuRadioGroup')

const PASCAL = { 'dropdown-menu': 'DropdownMenu', 'context-menu': 'ContextMenu' } as const
/** Our class list of a menu part: part('Item') is classes['dropdown-menu/DropdownMenuItem'] in a dropdown menu. */
export const partClasses = (kind: MenuKind, part: string) => classes[`${kind}/${PASCAL[kind]}${part}`] ?? classes[`dropdown-menu/DropdownMenu${part}`] ?? []

/** The enabled items of a menu panel, in order (not those of its sub-menus). */
export const items = (panel: Element | null | undefined) =>
  [...(panel?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])].filter((el) => el.closest('[role="menu"]') === panel && !el.hasAttribute('data-disabled'))

/** Arrow keys, Home and End move the focus through a panel's items, as reka-ui's menus. */
export function moveFocus(panel: HTMLElement, e: KeyboardEvent) {
  const list = items(panel)
  if (!list.length) return
  const at = list.indexOf(document.activeElement as HTMLElement)
  const to = { ArrowDown: at < 0 ? 0 : (at + 1) % list.length, ArrowUp: at < 0 ? list.length - 1 : (at - 1 + list.length) % list.length, Home: 0, End: list.length - 1 }[e.key]
  if (to === undefined) return
  e.preventDefault()
  list[to].focus()
}
