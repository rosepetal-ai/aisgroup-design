// Where a floating panel goes, as reka-ui places ours: on a side of its anchor (bottom by default), aligned to its
// start, centre or end, `sideOffset` away; on the other side when it does not fit, and kept on screen. It sets the
// CSS variables our classes read (--reka-<name>-trigger-width, -content-available-height…), data-side and data-align,
// and follows the anchor on scroll and resize.
import { onBeforeUnmount, watch, type Ref } from 'vue'

export type Side = 'top' | 'right' | 'bottom' | 'left'
export type Align = 'start' | 'center' | 'end'
export interface Placement {
  side?: Side
  align?: Align
  sideOffset?: number
  alignOffset?: number
  avoidCollisions?: boolean
  collisionPadding?: number | Partial<Record<Side, number>>
}
type Anchor = Element | { getBoundingClientRect(): DOMRect }

const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }

export function place(anchor: Anchor, el: HTMLElement, name: string, o: Placement = {}) {
  const { align = 'center', sideOffset = 0, alignOffset = 0, avoidCollisions = true } = o
  // one padding for every side, or one per side as reka-ui takes it
  const pad = (s: Side) => (typeof o.collisionPadding === 'object' ? (o.collisionPadding[s] ?? 0) : (o.collisionPadding ?? 0))
  let side = o.side ?? 'bottom'
  const a = anchor.getBoundingClientRect()
  const vw = document.documentElement.clientWidth
  const vh = document.documentElement.clientHeight
  el.style.setProperty(`--reka-${name}-trigger-width`, `${a.width}px`)
  const room = (s: Side) => (s === 'bottom' ? vh - a.bottom : s === 'top' ? a.top : s === 'left' ? a.left : vw - a.right) - sideOffset - pad(s)
  const vertical = side === 'top' || side === 'bottom'
  // measured at the corner, so the edge of the screen never narrows it where it stood before (a resize)
  Object.assign(el.style, { position: 'fixed', top: '0px', left: '0px' })
  // the available room first (the content may size to it), then the content's own size
  const size = () => ({ w: el.offsetWidth, h: el.offsetHeight })
  let { w, h } = size()
  if (avoidCollisions && room(side) < (vertical ? h : w) && room(OPPOSITE[side]) > room(side)) side = OPPOSITE[side]
  el.style.setProperty(`--reka-${name}-content-available-height`, `${Math.max(0, vertical ? room(side) : vh - pad('top') - pad('bottom'))}px`)
  el.style.setProperty(`--reka-${name}-content-available-width`, `${Math.max(0, vertical ? vw - pad('left') - pad('right') : room(side))}px`)
  ;({ w, h } = size())
  let x: number
  let y: number
  if (vertical) {
    y = side === 'bottom' ? a.bottom + sideOffset : a.top - sideOffset - h
    x = align === 'start' ? a.left + alignOffset : align === 'end' ? a.right - w - alignOffset : a.left + a.width / 2 - w / 2
    if (avoidCollisions) x = Math.min(Math.max(x, pad('left')), vw - w - pad('right'))
  } else {
    x = side === 'right' ? a.right + sideOffset : a.left - sideOffset - w
    y = align === 'start' ? a.top + alignOffset : align === 'end' ? a.bottom - h - alignOffset : a.top + a.height / 2 - h / 2
    if (avoidCollisions) y = Math.min(Math.max(y, pad('top')), vh - h - pad('bottom'))
  }
  const origin = { bottom: `${a.left + a.width / 2 - x}px 0px`, top: `${a.left + a.width / 2 - x}px ${h}px`, right: `0px ${a.top + a.height / 2 - y}px`, left: `${w}px ${a.top + a.height / 2 - y}px` }[side]
  el.style.setProperty(`--reka-${name}-content-transform-origin`, origin)
  // top and left, not a transform: the enter animations of our classes use transform
  Object.assign(el.style, { position: 'fixed', top: `${Math.round(y)}px`, left: `${Math.round(x)}px` })
  el.dataset.side = side
  el.dataset.align = align
}

/** Places `content` against `anchor` while `open`, and again on scroll, resize and when the content changes size. */
export function useFloating(open: Ref<boolean>, anchor: () => Anchor | null | undefined, content: Ref<HTMLElement | undefined>, name: string, options: () => Placement) {
  let observer: ResizeObserver | undefined
  const update = () => {
    const a = anchor()
    if (open.value && a && content.value) place(a, content.value, name, options())
  }
  const stop = () => {
    window.removeEventListener('scroll', update, true)
    window.removeEventListener('resize', update)
    observer?.disconnect()
  }
  watch(
    [open, content],
    () => {
      stop()
      if (!open.value || !content.value) return
      update()
      window.addEventListener('scroll', update, true)
      window.addEventListener('resize', update)
      observer = new ResizeObserver(update)
      observer.observe(content.value)
    },
    { flush: 'post' },
  )
  onBeforeUnmount(stop)
  return update
}

/** Closes on a pointer down outside `inside()` and on Escape, unless the event is prevented. */
export function useOutside(open: Ref<boolean>, inside: () => (Element | null | undefined)[], onOutside: (e: Event) => void, onEscape: (e: KeyboardEvent) => void) {
  const down = (e: PointerEvent) => {
    if (!inside().some((el) => el && el.contains(e.target as Node))) onOutside(e)
  }
  const key = (e: KeyboardEvent) => e.key === 'Escape' && onEscape(e)
  const off = () => {
    document.removeEventListener('pointerdown', down, true)
    document.removeEventListener('keydown', key)
  }
  watch(
    open,
    (v) => {
      off()
      if (v) {
        // after the click that opened it
        setTimeout(() => {
          if (!open.value) return
          document.addEventListener('pointerdown', down, true)
          document.addEventListener('keydown', key)
        })
      }
    },
    { immediate: true },
  )
  onBeforeUnmount(off)
}
