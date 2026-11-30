<script setup lang="ts">
// The guide's Empty: an empty state with no box or border («Keep ordinary empty states borderless»), the icon
// straight on the surface, the title in medium weight and a muted description; actions go in the default slot.
withDefaults(defineProps<{ title: string; description?: string; icon?: string }>(), {
  description: '',
  icon: '',
})
</script>

<template>
  <div
    data-slot="empty"
    class="flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 p-12 text-center text-balance"
  >
    <div class="flex max-w-sm flex-col items-center gap-2">
      <div v-if="icon || $slots.media" class="mb-2 flex shrink-0 items-center justify-center text-ais-muted-foreground">
        <slot name="media">
          <i :class="icon" :style="{ '--p-icon-size': '1.5rem' }" aria-hidden="true" />
        </slot>
      </div>
      <p class="text-lg font-medium tracking-tight text-ais-foreground">{{ title }}</p>
      <p v-if="description" class="text-sm/relaxed text-ais-muted-foreground">{{ description }}</p>
    </div>
    <div v-if="$slots.default" class="flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm">
      <slot />
    </div>
  </div>
</template>
