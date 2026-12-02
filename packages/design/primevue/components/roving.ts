// reka-ui's RovingFocusGroup for the kit's groups (RadioGroup, ToggleGroup, TabsList): the group is one tab stop, the
// arrows move between its items (along its orientation, looping when `loop`), Home and End go to the ends, and Tab
// into the group lands on the active item. Items carry tabindex 0 or -1, data-active and data-orientation as reka's.
import { computed, nextTick, onBeforeUnmount, ref, watch, type Ref } from 'vue'
import { createContext, useId } from './primitive'

type Orientation = 'horizontal' | 'vertical' | undefined
interface RovingContext {
  orientation: Ref<Orientation>
  dir: Ref<'ltr' | 'rtl'>
  loop: Ref<boolean>
  current: Ref<string | null>
  root: Ref<HTMLElement | undefined>
  tabbingBackOut: Ref<boolean>
  focusable: Ref<number>
}
const [useRoving, provideRoving] = createContext<RovingContext>('RovingFocusGroup')

const items = (root: HTMLElement | undefined) => [...(root?.querySelectorAll<HTMLElement>('[data-reka-collection-item]') ?? [])].filter((i) => i.dataset.disabled !== '')
function focusFirst(candidates: (HTMLElement | undefined)[]) {
  const before = document.activeElement
  for (const c of candidates) {
    if (c === before) return
    c?.focus()
    if (document.activeElement !== before) return
  }
}

/** The group: bind `attrs` and `on` to its element. */
export function useRovingGroup(o: { orientation: Ref<Orientation>; dir: Ref<'ltr' | 'rtl'>; loop: Ref<boolean> }) {
  const ctx: RovingContext = { ...o, current: ref(null), root: ref(), tabbingBackOut: ref(false), focusable: ref(0) }
  provideRoving(ctx)
  let clickFocus = false
  const attrs = computed(() => ({
    tabindex: ctx.tabbingBackOut.value || ctx.focusable.value === 0 ? -1 : 0,
    'data-orientation': ctx.orientation.value,
    dir: ctx.dir.value,
    style: 'outline: none;',
  }))
  const on = {
    mousedown: () => (clickFocus = true),
    mouseup: () => setTimeout(() => (clickFocus = false), 1),
    focus: (e: FocusEvent) => {
      if (e.currentTarget && e.target === e.currentTarget && !clickFocus && !ctx.tabbingBackOut.value) {
        const list = items(ctx.root.value)
        focusFirst([list.find((i) => i.getAttribute('data-active') === ''), list.find((i) => i.getAttribute('data-highlighted') === ''), ...list])
      }
      clickFocus = false
    },
    blur: () => (ctx.tabbingBackOut.value = false),
  }
  const setRoot = (el: unknown) => (ctx.root.value = ((el as { $el?: HTMLElement })?.$el ?? el) as HTMLElement | undefined)
  return { attrs, on, setRoot }
}

const KEYS: Record<string, 'prev' | 'next' | 'first' | 'last'> = { ArrowLeft: 'prev', ArrowUp: 'prev', ArrowRight: 'next', ArrowDown: 'next', PageUp: 'first', Home: 'first', PageDown: 'last', End: 'last' }

/** One item: bind `attrs` and `on` to its element; `focusable` and `active` as reka-ui's RovingFocusItem. */
export function useRovingItem(o: { focusable: () => boolean; active: () => boolean; allowShiftKey?: boolean }) {
  const ctx = useRoving()
  const id = useId(undefined, 'reka')
  // the group is a tab stop only while it has an item to focus
  watch(o.focusable, (now, before) => now !== !!before && (ctx.focusable.value += now ? 1 : -1), { immediate: true })
  onBeforeUnmount(() => o.focusable() && (ctx.focusable.value -= 1))
  const attrs = computed(() => ({
      tabindex: ctx.current.value === id ? 0 : -1,
      'data-orientation': ctx.orientation.value,
      'data-active': o.active() ? '' : undefined,
      'data-disabled': !o.focusable() ? '' : undefined,
      'data-reka-collection-item': '',
  }))
  function keydown(e: KeyboardEvent) {
    if (e.defaultPrevented) return
    if (e.key === 'Tab' && e.shiftKey) {
      ctx.tabbingBackOut.value = true
      return
    }
    if (e.target !== e.currentTarget) return
    let key = e.key
    if (ctx.dir.value === 'rtl') key = key === 'ArrowLeft' ? 'ArrowRight' : key === 'ArrowRight' ? 'ArrowLeft' : key
    if ((ctx.orientation.value === 'vertical' && ['ArrowLeft', 'ArrowRight'].includes(key)) || (ctx.orientation.value === 'horizontal' && ['ArrowUp', 'ArrowDown'].includes(key))) return
    const intent = KEYS[key]
    if (!intent || e.metaKey || e.ctrlKey || e.altKey || (!o.allowShiftKey && e.shiftKey)) return
    e.preventDefault()
    let list = items(ctx.root.value)
    if (intent === 'last') list.reverse()
    else if (intent === 'prev' || intent === 'next') {
      if (intent === 'prev') list.reverse()
      const i = list.indexOf(e.currentTarget as HTMLElement)
      list = ctx.loop.value ? [...list.slice(i + 1), ...list.slice(0, i + 1)] : list.slice(i + 1)
    }
    nextTick(() => focusFirst(list))
  }
  const on = {
    mousedown: (e: MouseEvent) => (o.focusable() ? (ctx.current.value = id) : e.preventDefault()),
    focus: () => (ctx.current.value = id),
    keydown,
  }
  return { attrs, on }
}
