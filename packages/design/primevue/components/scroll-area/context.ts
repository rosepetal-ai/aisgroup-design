// What AisScrollArea's parts share, as reka-ui's ScrollAreaRoot: the scrolling viewport, which bars it has, and when
// they show (`type`: hover by default, auto, always or scroll; hidden again after `scrollHideDelay`).
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useScrollArea, provideScrollArea] = createContext<{
  root: Ref<HTMLElement | undefined>
  viewport: Ref<HTMLElement | undefined>
  content: Ref<HTMLElement | undefined>
  type: Ref<'hover' | 'auto' | 'always' | 'scroll'>
  dir: Ref<'ltr' | 'rtl'>
  hideDelay: Ref<number>
  x: Ref<boolean>
  y: Ref<boolean>
}>('AisScrollArea')

export interface Sizes {
  content: number
  viewport: number
  scrollbar: { size: number; paddingStart: number; paddingEnd: number }
}
// reka-ui's scrollbar maths
const linear = (input: [number, number], output: [number, number]) => (v: number) =>
  input[0] === input[1] || output[0] === output[1] ? output[0] : output[0] + ((output[1] - output[0]) / (input[1] - input[0])) * (v - input[0])
export const thumbRatio = (viewport: number, content: number) => {
  const r = viewport / content
  return Number.isNaN(r) ? 0 : r
}
export function thumbSize(s: Sizes) {
  const ratio = thumbRatio(s.viewport, s.content)
  const padding = s.scrollbar.paddingStart + s.scrollbar.paddingEnd
  return Math.max((s.scrollbar.size - padding) * ratio, 18)
}
export function thumbOffset(scroll: number, s: Sizes, dir: 'ltr' | 'rtl' = 'ltr') {
  const size = thumbSize(s)
  const track = s.scrollbar.size - s.scrollbar.paddingStart - s.scrollbar.paddingEnd
  const maxScroll = s.content - s.viewport
  const range: [number, number] = dir === 'ltr' ? [0, maxScroll] : [maxScroll * -1, 0]
  return linear([0, maxScroll], [0, track - size])(Math.min(Math.max(scroll, range[0]), range[1]))
}
export function scrollFromPointer(pointer: number, offset: number, s: Sizes, dir: 'ltr' | 'rtl' = 'ltr') {
  const size = thumbSize(s)
  const at = offset || size / 2
  const min = s.scrollbar.paddingStart + at
  const max = s.scrollbar.size - s.scrollbar.paddingEnd - (size - at)
  const maxScroll = s.content - s.viewport
  return linear([min, max], dir === 'ltr' ? [0, maxScroll] : [maxScroll * -1, 0])(pointer)
}
