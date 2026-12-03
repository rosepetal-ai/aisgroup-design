<script setup lang="ts">
// The package's Carousel on PrimeVue's Carousel: the items of AisCarouselContent are its value, each drawn in its item
// slot with our classes and the item's own slot; AisCarouselPrevious and AisCarouselNext are its navigators (PrimeVue
// Buttons with our outline icon button). The arrow keys move it, as ours. Embla's options that PrimeVue has (loop,
// slidesToScroll, startIndex) carry over; how many slides show comes from the items' width (basis-1/3 shows three).
// `init-api` and the slot hand out the part of Embla's API a page uses (see interface.ts).
import Carousel from 'primevue/carousel'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { CarouselEmits, CarouselEvent, CarouselProps, UnwrapRefCarouselApi, WithClassAsProps } from './interface'
import { cn } from '../../../lib/utils'
import { buttonVariants } from '../button'
import { classes } from '../classes'
import { PartSlot, provideParts, type Part } from '../collect'
import { lucide } from '../lucide'
import { provideCarousel } from './useCarousel'

const ChevronLeftIcon = lucide('chevron-left')
const ChevronRightIcon = lucide('chevron-right')
const props = withDefaults(defineProps<CarouselProps & WithClassAsProps>(), { orientation: 'horizontal' })
const emits = defineEmits<CarouselEmits>()

const parts = provideParts()
const items = computed(() => parts.value.filter((p) => p.kind === 'item'))
const content = computed(() => parts.value.find((p) => p.kind === 'content'))
const prev = computed(() => parts.value.find((p) => p.kind === 'previous'))
const next = computed(() => parts.value.find((p) => p.kind === 'next'))
const orientation = computed(() => props.orientation)
const vertical = computed(() => props.orientation === 'vertical')

const carousel = ref<InstanceType<typeof Carousel> & { $el: HTMLElement }>()
const carouselRef = ref<HTMLElement>()
const page = ref(props.opts?.startIndex ?? 0)
const numScroll = computed(() => Math.max(1, Number(props.opts?.slidesToScroll) || 1))
const loop = computed(() => !!props.opts?.loop)
// the slides that fit in the viewport, from the first item's size (PrimeVue steps by 100 / numVisible % of the track)
const numVisible = ref(1)
function measure() {
  const list = carouselRef.value?.firstElementChild as HTMLElement | null | undefined
  const item = list?.querySelector<HTMLElement>('[data-slot=carousel-item]')
  if (!list || !item) return
  const fit = vertical.value ? list.offsetHeight / item.offsetHeight : list.offsetWidth / item.offsetWidth
  numVisible.value = Math.max(1, Math.round(fit) || 1)
}
// as PrimeVue counts its pages and disables its navigators
const pages = computed(() => Math.max(Math.ceil((items.value.length - numVisible.value) / numScroll.value) + 1, 0))
const canScrollPrev = computed(() => items.value.length > numVisible.value && (loop.value || page.value > 0))
const canScrollNext = computed(() => items.value.length > numVisible.value && (loop.value || page.value < pages.value - 1))
const scrollTo = (index: number) => {
  page.value = loop.value ? (index + pages.value) % pages.value : Math.min(Math.max(index, 0), pages.value - 1)
}
const scrollPrev = () => canScrollPrev.value && scrollTo(page.value - 1)
const scrollNext = () => canScrollNext.value && scrollTo(page.value + 1)

// Embla's API, as much as a page uses
const listeners = new Map<CarouselEvent, Set<(api: UnwrapRefCarouselApi) => void>>()
const fire = (event: CarouselEvent) => listeners.get(event)?.forEach((callback) => callback(api))
const api: UnwrapRefCarouselApi = {
  scrollPrev,
  scrollNext,
  scrollTo,
  canScrollPrev: () => canScrollPrev.value,
  canScrollNext: () => canScrollNext.value,
  selectedScrollSnap: () => page.value,
  scrollSnapList: () => Array.from({ length: pages.value }, (_, i) => i / Math.max(pages.value - 1, 1)),
  on: (event, callback) => (listeners.has(event) || listeners.set(event, new Set()), listeners.get(event)!.add(callback), api),
  off: (event, callback) => (listeners.get(event)?.delete(callback), api),
}
const carouselApi = ref<UnwrapRefCarouselApi>()
watch(page, () => fire('select'))
watch(pages, () => fire('reInit'))
watch(items, measure, { flush: 'post' })
let observer: ResizeObserver | undefined
onMounted(() => {
  carouselRef.value = carousel.value?.$el.querySelector<HTMLElement>('[data-slot=carousel-content]') ?? undefined
  observer = new ResizeObserver(measure)
  if (carousel.value?.$el) observer.observe(carousel.value.$el)
  measure()
  carouselApi.value = api
  emits('init-api', api)
  fire('init')
})
onBeforeUnmount(() => observer?.disconnect())

provideCarousel({ carouselRef, carouselApi, canScrollPrev, canScrollNext, scrollPrev, scrollNext, orientation, parts })
defineExpose({ canScrollNext, canScrollPrev, carouselApi, carouselRef, orientation, scrollNext, scrollPrev })

function onKeyDown(event: KeyboardEvent) {
  const prevKey = vertical.value ? 'ArrowUp' : 'ArrowLeft'
  const nextKey = vertical.value ? 'ArrowDown' : 'ArrowRight'
  if (event.key === prevKey) {
    event.preventDefault()
    scrollPrev()
  } else if (event.key === nextKey) {
    event.preventDefault()
    scrollNext()
  }
}

// Ours' classes: the root, the track (horizontal, vertical), an item, the navigators
const CC = classes['carousel/CarouselContent']
const CI = classes['carousel/CarouselItem']
const NAV = { previous: classes['carousel/CarouselPrevious'], next: classes['carousel/CarouselNext'] }
const itemClass = (part?: Part) => cn(CI[0], vertical.value ? CI[2] : CI[1], part?.props.class)
const buttonProps = (part: Part | undefined, dir: 'previous' | 'next') =>
  part
    ? {
        ...part.attrs,
        'label': part.props.label,
        'data-slot': `carousel-${dir}`,
        'data-variant': part.props.variant,
        'data-size': part.props.size,
        'class': cn(buttonVariants({ variant: part.props.variant, size: part.props.size }), NAV[dir][0], vertical.value ? NAV[dir][2] : NAV[dir][1], part.props.class),
      }
    : { class: 'hidden' }
const pt = computed(() => ({
  root: { 'data-slot': 'carousel', 'aria-roledescription': 'carousel', 'tabindex': 0, 'class': cn('relative', props.class), 'onKeydown': onKeyDown },
  contentContainer: { class: 'contents' },
  content: { class: 'contents' },
  viewport: { 'data-slot': 'carousel-content', 'class': CC[0] },
  itemList: { ...content.value?.attrs, class: cn('flex', vertical.value ? CC[2] : CC[1], content.value?.props.class) },
  item: ({ context }: { context: { index: number } }) => ({ ...items.value[context.index]?.attrs, 'data-slot': 'carousel-item', 'aria-roledescription': 'slide', 'class': itemClass(items.value[context.index]) }),
  // the copies PrimeVue puts at both ends of the track with loop
  itemClone: { 'aria-hidden': 'true', 'class': itemClass(items.value[0]) },
  pcPrevButton: { label: { class: 'sr-only' } },
  pcNextButton: { label: { class: 'sr-only' } },
  footer: { class: 'contents' },
}))
</script>

<template>
  <Carousel
    ref="carousel"
    unstyled
    :value="items"
    :page="page"
    :num-visible="numVisible"
    :num-scroll="numScroll"
    :circular="loop"
    :orientation="orientation"
    vertical-view-port-height=""
    :show-navigators="!!(prev || next)"
    :show-indicators="false"
    :prev-button-props="buttonProps(prev, 'previous')"
    :next-button-props="buttonProps(next, 'next')"
    :pt="pt"
    @update:page="page = $event"
  >
    <template #item="{ data }">
      <PartSlot :part="data" />
    </template>
    <template #previcon>
      <PartSlot v-if="prev?.slots.default" :part="prev" />
      <ChevronLeftIcon v-else :class="NAV.previous[3]" />
    </template>
    <template #nexticon>
      <PartSlot v-if="next?.slots.default" :part="next" />
      <ChevronRightIcon v-else :class="NAV.next[3]" />
    </template>
    <template #empty>
      <span v-if="false" />
    </template>
    <template #footer>
      <slot :can-scroll-next="canScrollNext" :can-scroll-prev="canScrollPrev" :carousel-api="carouselApi" :carousel-ref="carouselRef" :orientation="orientation" :scroll-next="scrollNext" :scroll-prev="scrollPrev" />
    </template>
  </Carousel>
</template>
