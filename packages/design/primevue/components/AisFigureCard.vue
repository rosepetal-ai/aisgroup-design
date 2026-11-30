<script setup lang="ts">
// One figure of the guide's figure-cards block on PrimeVue's Card: the muted label, the value large (30 px,
// semibold, tabular figures) and an optional detail line. #label and #value replace the text (a help icon beside
// the label, or a value with its own data-* attributes); the default slot adds the card's real content under the
// figure. Figures that belong together are grouped in AisFigureCards.
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'

withDefaults(defineProps<{ label?: string; value?: string | number; detail?: string; loading?: boolean }>(), {
  label: '',
  value: '',
  detail: '',
  loading: false,
})
</script>

<template>
  <Card data-slot="figure-card" class="h-full min-w-0">
    <template #content>
      <div class="flex min-w-0 flex-col gap-1">
        <p class="text-sm text-ais-muted-foreground">
          <slot name="label">{{ label }}</slot>
        </p>
        <Skeleton v-if="loading" height="2.25rem" width="6rem" />
        <p v-else data-figure-value class="truncate text-3xl font-semibold tracking-tight tabular-nums text-ais-foreground">
          <slot name="value">{{ value }}</slot>
        </p>
      </div>
      <p v-if="detail" class="mt-3 text-sm tabular-nums text-ais-muted-foreground">{{ detail }}</p>
      <slot />
    </template>
  </Card>
</template>
