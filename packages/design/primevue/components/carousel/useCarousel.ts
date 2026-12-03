// The Carousel's state for its parts: the page PrimeVue's Carousel shows, whether it can move, and the parts declared
// inside it (content, items, previous and next), which AisCarousel gives PrimeVue's Carousel.
import type { Ref, ShallowRef } from 'vue'
import type { UnwrapRefCarouselApi } from './interface'
import type { Part } from '../collect'
import { createContext } from '../primitive'

export interface CarouselContext {
  carouselRef: Ref<HTMLElement | undefined>
  carouselApi: Ref<UnwrapRefCarouselApi | undefined>
  canScrollPrev: Ref<boolean>
  canScrollNext: Ref<boolean>
  scrollPrev: () => void
  scrollNext: () => void
  orientation: Ref<'horizontal' | 'vertical'>
  parts: ShallowRef<Part[]>
}

const [useCarousel, provideCarousel] = createContext<CarouselContext>('AisCarousel')

export { provideCarousel, useCarousel }
