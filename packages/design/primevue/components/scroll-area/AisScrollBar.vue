<script setup lang="ts">
// A bar of AisScrollArea, vertical by default: a 10 px track along the edge with a round thumb that follows the
// scroll; dragging the thumb or pressing the track scrolls. It shows only when the content overflows.
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { scrollFromPointer, thumbOffset, thumbRatio, thumbSize, useScrollArea, type Sizes } from './context'

const props = withDefaults(defineProps<{ orientation?: 'vertical' | 'horizontal'; forceMount?: boolean; class?: HTMLAttributes['class'] }>(), { orientation: 'vertical', forceMount: false, class: undefined })
const ctx = useScrollArea()
const horizontal = computed(() => props.orientation === 'horizontal')
const bar = ref<HTMLElement>()
const thumb = ref<HTMLElement>()
const C = classes['scroll-area/ScrollBar']

// when it shows: reka-ui's hover, auto, always and scroll types
const overflow = ref(false)
const hovered = ref(false)
const scrolling = ref(false)
let timer: number | undefined
const visible = computed(() => {
  if (props.forceMount || ctx.type.value === 'always') return true
  if (ctx.type.value === 'hover') return hovered.value && overflow.value
  if (ctx.type.value === 'scroll') return scrolling.value && overflow.value
  return overflow.value
})
const sizes = reactive<Sizes>({ content: 0, viewport: 0, scrollbar: { size: 0, paddingStart: 0, paddingEnd: 0 } })
function measure() {
  const v = ctx.viewport.value
  if (!v) return
  overflow.value = horizontal.value ? v.offsetWidth < v.scrollWidth : v.offsetHeight < v.scrollHeight
  sizes.content = horizontal.value ? v.scrollWidth : v.scrollHeight
  sizes.viewport = horizontal.value ? v.offsetWidth : v.offsetHeight
  if (!bar.value) return
  const style = getComputedStyle(bar.value)
  sizes.scrollbar = horizontal.value
    ? { size: bar.value.clientWidth, paddingStart: parseInt(style.paddingLeft) || 0, paddingEnd: parseInt(style.paddingRight) || 0 }
    : { size: bar.value.clientHeight, paddingStart: parseInt(style.paddingTop) || 0, paddingEnd: parseInt(style.paddingBottom) || 0 }
  place()
}
function place() {
  const v = ctx.viewport.value
  if (!v || !thumb.value) return
  const at = thumbOffset(horizontal.value ? v.scrollLeft : v.scrollTop, sizes, ctx.dir.value)
  thumb.value.style.transform = horizontal.value ? `translate3d(${at}px, 0, 0)` : `translate3d(0, ${at}px, 0)`
}
const hasThumb = computed(() => {
  const r = thumbRatio(sizes.viewport, sizes.content)
  return r > 0 && r < 1
})
const enter = () => {
  window.clearTimeout(timer)
  hovered.value = true
}
const leave = () => (timer = window.setTimeout(() => (hovered.value = false), ctx.hideDelay.value))
const onScroll = () => {
  place()
  scrolling.value = true
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (scrolling.value = false), ctx.hideDelay.value)
}
let observer: ResizeObserver | undefined
onMounted(() => {
  if (horizontal.value) ctx.x.value = true
  else ctx.y.value = true
  ctx.root.value?.addEventListener('pointerenter', enter)
  ctx.root.value?.addEventListener('pointerleave', leave)
  ctx.viewport.value?.addEventListener('scroll', onScroll, { passive: true })
  observer = new ResizeObserver(() => measure())
  for (const el of [ctx.viewport.value, ctx.content.value]) if (el) observer.observe(el)
  measure()
})
onBeforeUnmount(() => {
  if (horizontal.value) ctx.x.value = false
  else ctx.y.value = false
  window.clearTimeout(timer)
  observer?.disconnect()
  ctx.root.value?.removeEventListener('pointerenter', enter)
  ctx.root.value?.removeEventListener('pointerleave', leave)
  ctx.viewport.value?.removeEventListener('scroll', onScroll)
})
watch([visible, bar], () => requestAnimationFrame(measure), { flush: 'post' })

// dragging: the thumb keeps the point it was taken by; a press on the track centres the thumb there
let grab = 0
let rect: DOMRect | undefined
function scrollTo(e: PointerEvent) {
  const v = ctx.viewport.value
  if (!rect || !v) return
  const to = scrollFromPointer(horizontal.value ? e.clientX - rect.left : e.clientY - rect.top, grab, sizes, ctx.dir.value)
  if (horizontal.value) v.scrollLeft = to
  else v.scrollTop = to
}
function down(e: PointerEvent) {
  if (e.button !== 0) return
  ;(e.target as Element).setPointerCapture(e.pointerId)
  rect = bar.value!.getBoundingClientRect()
  document.body.style.webkitUserSelect = 'none'
  if (ctx.viewport.value) ctx.viewport.value.style.scrollBehavior = 'auto'
  scrollTo(e)
}
function up(e: PointerEvent) {
  const el = e.target as Element
  if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
  document.body.style.webkitUserSelect = ''
  if (ctx.viewport.value) ctx.viewport.value.style.scrollBehavior = ''
  rect = undefined
  grab = 0
}
function thumbDown(e: PointerEvent) {
  const r = (e.target as Element).getBoundingClientRect()
  grab = horizontal.value ? e.clientX - r.left : e.clientY - r.top
}
function wheel(e: WheelEvent) {
  const v = ctx.viewport.value
  if (!v) return
  const to = (horizontal.value ? v.scrollLeft : v.scrollTop) + e.deltaY
  if (horizontal.value) v.scrollLeft = to
  else v.scrollTop = to
  if (to > 0 && to < sizes.content - sizes.viewport) e.preventDefault()
}
const style = computed(() =>
  horizontal.value
    ? { position: 'absolute' as const, bottom: 0, left: ctx.dir.value === 'rtl' ? 'var(--reka-scroll-area-corner-width)' : 0, right: ctx.dir.value === 'ltr' ? 'var(--reka-scroll-area-corner-width)' : 0, '--reka-scroll-area-thumb-width': `${thumbSize(sizes)}px` }
    : { position: 'absolute' as const, top: 0, right: ctx.dir.value === 'ltr' ? 0 : undefined, left: ctx.dir.value === 'rtl' ? 0 : undefined, bottom: 'var(--reka-scroll-area-corner-height)', '--reka-scroll-area-thumb-height': `${thumbSize(sizes)}px` },
)
</script>

<template>
  <div
    v-if="visible"
    ref="bar"
    data-slot="scroll-area-scrollbar"
    :data-orientation="orientation"
    :data-state="visible ? 'visible' : 'hidden'"
    :style="style"
    :class="cn(C[0], props.class)"
    @pointerdown="down"
    @pointermove="(e: PointerEvent) => rect && scrollTo(e)"
    @pointerup="up"
    @wheel="wheel"
  >
    <div
      v-if="hasThumb"
      ref="thumb"
      data-slot="scroll-area-thumb"
      data-state="visible"
      style="width: var(--reka-scroll-area-thumb-width); height: var(--reka-scroll-area-thumb-height)"
      :class="C[1]"
      @pointerdown="thumbDown"
    />
  </div>
</template>
