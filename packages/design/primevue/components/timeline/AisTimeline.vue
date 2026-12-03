<script setup lang="ts">
// The package's Timeline on PrimeVue's Timeline (unstyled): its list is ours and its events are our AisTimelineItem
// parts in order. Each event's marker slot draws our marker (the dot, or the item's marker slot) and the line to the
// next event, its content slot the item's content.
import Timeline from 'primevue/timeline'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts, type Part } from '../collect'
import { AisSeparator } from '../separator'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const parts = provideParts()
const C = classes['timeline/TimelineItem']
type At = { context: { index: number } }
const Render = (p: { part: Part; name: string }) => p.part.slots[p.name]?.()
</script>

<template>
  <Timeline
    unstyled
    :value="parts"
    data-slot="timeline"
    :class="cn(classes['timeline/Timeline'][0], props.class)"
    :pt="{
      event: ({ context }: At) => ({ 'data-slot': 'timeline-item', class: cn(C[0], parts[context.index]?.props.class) }),
      eventOpposite: { class: 'hidden' },
      eventSeparator: { class: C[1] },
      eventContent: { 'data-slot': 'timeline-content', class: C[5] },
    }"
  >
    <template #marker="{ item }">
      <span data-slot="timeline-marker" :class="C[2]">
        <Render v-if="item.slots.marker" :part="item" name="marker" />
        <span v-else :class="C[3]" />
      </span>
      <div :class="C[4]"><AisSeparator orientation="vertical" /></div>
    </template>
    <template #connector />
    <template #content="{ item }"><Render :part="item" name="default" /></template>
  </Timeline>
  <slot />
</template>
