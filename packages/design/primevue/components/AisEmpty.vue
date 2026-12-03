<script setup lang="ts">
// The guide's Empty: an empty state with no box or border («Keep ordinary empty states borderless»). Used as the
// package's Empty, it is the container of AisEmptyHeader, AisEmptyMedia, AisEmptyTitle, AisEmptyDescription and
// AisEmptyContent. With a `title`, it lays them out itself: the icon (`icon`, a `li li-<name>` class, or #media)
// straight on the surface, the title in medium weight, a muted description, and the actions in the default slot.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../lib/utils'
import AisEmptyContent from './empty/AisEmptyContent.vue'
import AisEmptyDescription from './empty/AisEmptyDescription.vue'
import AisEmptyHeader from './empty/AisEmptyHeader.vue'
import AisEmptyMedia from './empty/AisEmptyMedia.vue'
import AisEmptyTitle from './empty/AisEmptyTitle.vue'

const props = withDefaults(defineProps<{ title?: string; description?: string; icon?: string; class?: HTMLAttributes['class'] }>(), {
  title: '',
  description: '',
  icon: '',
  class: undefined,
})
</script>

<template>
  <div
    data-slot="empty"
    :class="cn('gap-4 p-12 flex w-full min-w-0 flex-1 flex-col items-center justify-center text-center text-balance', props.class)"
  >
    <template v-if="title">
      <AisEmptyHeader>
        <AisEmptyMedia v-if="icon || $slots.media" variant="icon">
          <slot name="media"><i :class="icon" aria-hidden="true" /></slot>
        </AisEmptyMedia>
        <AisEmptyTitle>{{ title }}</AisEmptyTitle>
        <AisEmptyDescription v-if="description">{{ description }}</AisEmptyDescription>
      </AisEmptyHeader>
      <AisEmptyContent v-if="$slots.default"><slot /></AisEmptyContent>
    </template>
    <slot v-else />
  </div>
</template>
