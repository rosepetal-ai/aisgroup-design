// DropdownMenu and ContextMenu on PrimeVue's menus: the items, checkbox and radio items, labels, separators and
// submenus declared inside the content become the model of PrimeVue's Menu (popup), TieredMenu (popup, when there is a
// submenu) or ContextMenu, and each entry is drawn with our classes, data-slots and states and its own slot.
// PrimeVue's keyboard model: the focus stays on the list and the item it highlights carries data-highlighted.
import { h, mergeProps, type HTMLAttributes, type Ref } from 'vue'
import { cn } from '../../lib/utils'
import { classes } from './classes'
import { partText, type Part } from './collect'
import { createContext } from './primitive'

export type MenuKind = 'dropdown-menu' | 'context-menu'
export const [useMenu, provideMenu] = createContext<{
  kind: MenuKind
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<HTMLElement | undefined>
  /** the right-click a context menu opens at */
  event: Ref<MouseEvent | undefined>
}>(['AisDropdownMenu', 'AisContextMenu'])
export const [useMenuRadio, provideMenuRadio] = createContext<{ value: Ref<unknown>; update: (v: unknown) => void }>('AisDropdownMenuRadioGroup')

const PASCAL = { 'dropdown-menu': 'DropdownMenu', 'context-menu': 'ContextMenu' } as const
/** Our class list of a menu part: partClasses(kind, 'Item') is classes['dropdown-menu/DropdownMenuItem'] in a dropdown menu. */
export const partClasses = (kind: MenuKind, part: string) => classes[`${kind}/${PASCAL[kind]}${part}`] ?? classes[`dropdown-menu/DropdownMenu${part}`] ?? []

// ours paint the focused item; PrimeVue's highlighted item has data-highlighted instead
const HIGHLIGHT = {
  item: 'data-highlighted:bg-ais-accent data-highlighted:text-ais-accent-foreground data-[variant=destructive]:data-highlighted:bg-ais-destructive/10 dark:data-[variant=destructive]:data-highlighted:bg-ais-destructive/20 data-[variant=destructive]:data-highlighted:text-ais-destructive not-data-[variant=destructive]:data-highlighted:**:text-ais-accent-foreground',
  check: 'data-highlighted:bg-ais-accent data-highlighted:text-ais-accent-foreground data-highlighted:**:text-ais-accent-foreground',
}

export interface Entry {
  key: string
  label: string
  part: Part
  disabled?: boolean
  separator?: boolean
  items?: Entry[]
  class?: unknown
}

const ids = new WeakMap<Part, string>()
let next = 0
const keyOf = (p: Part) => ids.get(p) ?? (ids.set(p, `m${++next}`), ids.get(p)!)

/** PrimeVue's model from the parts; `headers`: labels as Menu's submenu labels (else lines that cannot be chosen). */
export function toModel(kind: MenuKind, parts: Part[], headers: boolean): Entry[] {
  return parts.flatMap((part): Entry[] => {
    const key = keyOf(part)
    switch (part.kind) {
      case 'item':
      case 'checkbox':
      case 'radio':
        return [{ key, label: partText(part), disabled: !!part.props.disabled, part }]
      case 'separator':
        return [{ key, label: '', separator: true, class: part.props.class, part }]
      case 'label':
        return headers
          ? [{ key, label: partText(part), items: [], class: cn(partClasses(kind, 'Label')[0], part.props.inset && 'pl-8', part.props.class), part }]
          : [{ key, label: partText(part), disabled: true, part }]
      case 'sub': {
        const inner = part.parts?.value ?? []
        const trigger = inner.find((p) => p.kind === 'sub-trigger')
        const items = toModel(kind, inner.filter((p) => p !== trigger && p.kind !== 'sub-content'), headers)
        return trigger ? [{ key, label: partText(trigger), disabled: !!trigger.props.disabled, items, part: trigger }] : []
      }
      default:
        return []
    }
  })
}

const state = (p: Part) => {
  if (p.kind === 'checkbox') return p.props.modelValue === 'indeterminate' ? 'indeterminate' : p.props.modelValue ? 'checked' : 'unchecked'
  if (p.kind === 'radio') return p.context?.value.value === p.props.value ? 'checked' : 'unchecked'
}

/** The attributes of an entry's element (PrimeVue's item link), from the context PrimeVue gives its pt. */
export function entryAttrs(kind: MenuKind, { item, focused, active }: { item: Entry; focused?: boolean; active?: boolean }) {
  const p = item.part
  const on = { 'data-highlighted': focused ? '' : undefined, 'data-disabled': p.props.disabled ? '' : undefined }
  switch (p.kind) {
    case 'checkbox':
    case 'radio': {
      const name = p.kind === 'checkbox' ? 'CheckboxItem' : 'RadioItem'
      return { ...on, 'data-slot': `${kind}-${p.kind}-item`, 'data-state': state(p), class: cn(partClasses(kind, name)[0], HIGHLIGHT.check, p.props.class) }
    }
    case 'label':
      return { 'data-slot': `${kind}-label`, 'data-inset': p.props.inset ? '' : undefined, class: cn(partClasses(kind, 'Label')[0], p.props.class) }
    case 'sub-trigger':
      return { ...on, 'data-slot': `${kind}-sub-trigger`, 'data-inset': p.props.inset ? '' : undefined, 'data-state': active ? 'open' : 'closed', class: cn(partClasses(kind, 'SubTrigger')[0], HIGHLIGHT.item, p.props.class) }
    default:
      return { ...on, 'data-slot': `${kind}-item`, 'data-variant': p.props.variant ?? 'default', 'data-inset': p.props.inset ? '' : undefined, class: cn(partClasses(kind, 'Item')[0], HIGHLIGHT.item, p.props.class) }
  }
}

/** A press on an entry, as reka-ui's: a checkbox toggles, a radio item is chosen, and `select` prevented keeps the menu open. */
function choose(p: Part, e: MouseEvent) {
  if (p.props.disabled) return e.stopPropagation()
  if (p.kind === 'sub-trigger' || p.kind === 'label') return
  if (p.kind === 'checkbox') p.emit?.('update:modelValue', p.props.modelValue === 'indeterminate' ? true : !p.props.modelValue)
  if (p.kind === 'radio') p.context?.update(p.props.value)
  const select = new CustomEvent('menu.itemSelect', { cancelable: true, detail: { originalEvent: e } })
  p.emit?.('select', select)
  // PrimeVue closes the menu on the press that reaches its item
  if (select.defaultPrevented) e.stopPropagation()
}

/** PrimeVue's item slot: our entry inside its item link (which carries the attributes above). */
export function renderEntry(kind: MenuKind, { item, props }: { item: Entry; props: { action: Record<string, unknown> } }) {
  const p = item.part
  const content = p.slots.default?.()
  const indicator = (name: string) =>
    h('span', { class: partClasses(kind, name)[1], 'data-slot': `${kind}-${p.kind}-item-indicator` }, state(p) === 'unchecked' ? [] : p.slots['indicator-icon']?.() ?? [h('i', { class: ['li', state(p) === 'indeterminate' ? 'li-minus' : 'li-check'], 'aria-hidden': 'true' })])
  const children =
    p.kind === 'checkbox' ? [indicator('CheckboxItem'), content] : p.kind === 'radio' ? [indicator('RadioItem'), content] : p.kind === 'sub-trigger' ? [content, h('i', { class: 'li li-chevron-right cn-rtl-flip ml-auto', 'aria-hidden': 'true' })] : content
  return h('a', mergeProps(props.action, p.attrs, { onClick: (e: MouseEvent) => choose(p, e) }), children)
}

/** The pass-through of PrimeVue's menu: our content, list, separators and submenus. */
export function menuPt(kind: MenuKind, content: { class?: HTMLAttributes['class']; attrs: Record<string, unknown>; triggerWidth?: number; sub: boolean }) {
  const link = ({ context }: { context: { item: Entry; focused?: boolean; active?: boolean } }) => entryAttrs(kind, context)
  return {
    root: {
      ...content.attrs,
      'data-slot': `${kind}-content`,
      'data-state': 'open',
      'data-side': 'bottom',
      style: content.triggerWidth ? { [`--reka-${kind}-trigger-width`]: `${content.triggerWidth}px` } : undefined,
      // a submenu sits inside the panel (PrimeVue's DOM), so the panel does not clip
      class: cn(partClasses(kind, 'Content')[0], content.sub && 'overflow-visible', content.class),
    },
    list: { class: 'outline-none' },
    rootList: { class: 'outline-none' },
    // the item positions its submenu; its content wrapper adds no box, but a submenu's trigger keeps it (PrimeVue
    // measures it to flip the submenu)
    item: { class: 'relative' },
    itemContent: ({ context }: { context: { item: Entry } }) => ({ class: context.item.items?.length ? undefined : 'contents' }),
    itemLink: link,
    separator: { 'data-slot': `${kind}-separator`, class: partClasses(kind, 'Separator')[0] },
    submenuLabel: { 'data-slot': `${kind}-label` },
    // PrimeVue shows a submenu with display flex
    submenu: { 'data-slot': `${kind}-sub-content`, 'data-state': 'open', class: cn(partClasses(kind, 'SubContent')[0], 'absolute flex-col') },
  }
}
