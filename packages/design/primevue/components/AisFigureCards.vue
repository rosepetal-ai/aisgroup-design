<script setup lang="ts">
// The guide's figure-cards block: the figures of an overview as cards, up to four in a row on a wide screen, two on
// a tablet and one on a phone. Figures that belong together are one AisFigureCards. `attrs` go on each figure's
// card (an app's test ids, for instance).
import type { HTMLAttributes } from 'vue'
import { cn } from '../../lib/utils'
import AisFigureCard from './AisFigureCard.vue'

export interface AisFigure {
  id: string
  label: string
  value: string | number
  detail?: string
  attrs?: Record<string, string>
}

const props = withDefaults(defineProps<{ figures: AisFigure[]; loading?: boolean; class?: HTMLAttributes['class'] }>(), { loading: false, class: undefined })
</script>

<template>
  <div data-slot="figure-cards" :class="cn('grid gap-4 sm:grid-cols-2 xl:grid-cols-4', props.class)">
    <AisFigureCard
      v-for="figure in figures"
      :key="figure.id"
      v-bind="figure.attrs"
      :label="figure.label"
      :value="figure.value"
      :detail="figure.detail"
      :loading="loading"
    />
  </div>
</template>
