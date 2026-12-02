<script setup lang="ts">
// One figure of the guide's figure-cards block, as ours: the card with the muted label, the value large (30 px,
// semibold, tabular figures) and an optional detail line. #label and #value replace the text (a help icon beside
// the label, or a value with its own data-* attributes); the default slot adds the card's real content under the
// figure. Figures that belong together are grouped in AisFigureCards.
import { AisCard, AisCardContent, AisCardDescription, AisCardHeader, AisCardTitle } from './card'
import { AisSkeleton } from './skeleton'

withDefaults(defineProps<{ label?: string; value?: string | number; detail?: string; loading?: boolean }>(), {
  label: '',
  value: '',
  detail: '',
  loading: false,
})
</script>

<template>
  <AisCard>
    <AisCardHeader>
      <AisCardDescription><slot name="label">{{ label }}</slot></AisCardDescription>
      <AisSkeleton v-if="loading" class="h-9 w-24" />
      <AisCardTitle v-else data-figure-value class="text-3xl font-semibold tracking-tight tabular-nums">
        <slot name="value">{{ value }}</slot>
      </AisCardTitle>
    </AisCardHeader>
    <AisCardContent v-if="detail || $slots.default" class="text-ais-muted-foreground tabular-nums">
      {{ detail }}
      <slot />
    </AisCardContent>
  </AisCard>
</template>
