// The Carousel's props and API. Ours takes Embla's options and plugins; the kit is on PrimeVue's Carousel, which takes
// the options that have a PrimeVue counterpart (loop, slidesToScroll, startIndex) and no plugins, and hands out the
// part of Embla's API a page uses: scrollPrev, scrollNext, scrollTo, canScrollPrev, canScrollNext,
// selectedScrollSnap, scrollSnapList, on and off ('select', 'init', 'reInit').
import type { HTMLAttributes } from 'vue'

export interface CarouselOptions {
  /** after the last slide comes the first (PrimeVue's circular) */
  loop?: boolean
  /** slides per step (PrimeVue's numScroll) */
  slidesToScroll?: number
  /** the first slide shown (PrimeVue's page) */
  startIndex?: number
  [option: string]: unknown
}

export type CarouselEvent = 'select' | 'init' | 'reInit'

export interface UnwrapRefCarouselApi {
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
  canScrollPrev: () => boolean
  canScrollNext: () => boolean
  selectedScrollSnap: () => number
  scrollSnapList: () => number[]
  on: (event: CarouselEvent, callback: (api: UnwrapRefCarouselApi) => void) => UnwrapRefCarouselApi
  off: (event: CarouselEvent, callback: (api: UnwrapRefCarouselApi) => void) => UnwrapRefCarouselApi
}

export interface CarouselProps {
  opts?: CarouselOptions
  /** Embla's plugins: PrimeVue's Carousel takes none */
  plugins?: unknown[]
  orientation?: 'horizontal' | 'vertical'
}

export interface CarouselEmits {
  (e: 'init-api', payload: UnwrapRefCarouselApi): void
}

export interface WithClassAsProps {
  class?: HTMLAttributes['class']
}
