<script setup lang="ts">
// The package's Label: the name of a field, 14 px medium, dimmed beside a disabled control. A double click on it
// never selects its text.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

const props = defineProps<{ for?: string; as?: string; class?: HTMLAttributes['class'] }>()

function onMousedown(event: MouseEvent) {
  if (!(event.target as Element).closest('button, input, select, textarea') && event.detail > 1) event.preventDefault()
}
</script>

<template>
  <component
    :is="as ?? 'label'"
    data-slot="label"
    :for="props.for"
    :class="cn('gap-2 text-sm leading-none font-medium group-data-[disabled=true]:opacity-50 peer-disabled:opacity-50 peer-data-disabled:opacity-50 flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed peer-data-disabled:cursor-not-allowed', props.class)"
    @mousedown="onMousedown"
  >
    <slot />
  </component>
</template>
