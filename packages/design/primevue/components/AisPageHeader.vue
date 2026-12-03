<script setup lang="ts">
// The header of the guide's PageLayout: a 24 px title in medium weight, the status beside it (#status), facts or a
// muted description below (#description or `description`) and the actions on the right (#actions). `compact`
// shrinks it (16 px title, no description) for a header that sticks while scrolling.
withDefaults(defineProps<{ title: string; description?: string; compact?: boolean }>(), {
  description: '',
  compact: false,
})
</script>

<template>
  <div data-slot="page-header" class="flex shrink-0 flex-wrap items-start justify-between gap-4">
    <div class="flex min-w-0 flex-col gap-0.5">
      <div class="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
        <h1
          class="min-w-0 truncate font-medium tracking-tight text-ais-foreground transition-[font-size] duration-200 motion-reduce:transition-none"
          :class="compact ? 'text-base' : 'text-2xl'"
          :title="title"
        >
          {{ title }}
        </h1>
        <slot name="status" />
      </div>
      <div
        v-if="!compact && ($slots.description || description)"
        class="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 break-words text-ais-muted-foreground"
      >
        <slot name="description">{{ description }}</slot>
      </div>
    </div>
    <!-- The actions wrap on narrow screens so they never overflow the page (390 px) -->
    <div v-if="$slots.actions" class="flex min-w-0 max-w-full flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
