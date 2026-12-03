<script setup lang="ts">
// The initials of AisAvatar, while there is no picture; `delayMs` waits that long before showing them.
import { onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { useAvatar } from './context'

const props = defineProps<{ delayMs?: number; class?: HTMLAttributes['class'] }>()
const { status } = useAvatar()
const ready = ref(!props.delayMs)
onMounted(() => {
  if (props.delayMs) setTimeout(() => (ready.value = true), props.delayMs)
})
</script>

<template>
  <span
    v-if="ready && status !== 'loaded'"
    data-slot="avatar-fallback"
    :class="cn('bg-ais-muted text-ais-muted-foreground rounded-full flex size-full items-center justify-center text-sm group-data-[size=sm]/avatar:text-sm', props.class)"
  >
    <slot />
  </span>
</template>
