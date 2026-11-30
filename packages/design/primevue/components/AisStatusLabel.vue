<script setup lang="ts">
// The guide's StatusLabel: an icon in the tone and the word in muted text. Never colour alone or a tinted pill.
// `icon` replaces the tone's icon (a clock for «pending», for instance) with a `li li-<name>` class.
import { computed } from 'vue'

export type AisStatusTone = 'success' | 'warning' | 'destructive' | 'info' | 'neutral' | 'running'

const props = withDefaults(defineProps<{ tone?: AisStatusTone; icon?: string }>(), {
  tone: 'neutral',
  icon: undefined,
})

const ICONS: Record<AisStatusTone, string> = {
  success: 'li li-circle-check',
  warning: 'li li-triangle-alert',
  destructive: 'li li-circle-x',
  info: 'li li-info',
  neutral: 'li li-circle',
  running: 'li li-loader-circle li-spin',
}
const TONES: Record<AisStatusTone, string> = {
  success: 'text-ais-success',
  warning: 'text-ais-warning',
  destructive: 'text-ais-destructive',
  info: 'text-ais-info',
  neutral: '',
  running: '',
}

const iconClass = computed(() => [props.icon ?? ICONS[props.tone], TONES[props.tone]])
</script>

<template>
  <span
    data-slot="status-label"
    :data-tone="tone"
    class="inline-flex items-center gap-1.5 whitespace-nowrap text-ais-muted-foreground"
  >
    <i :class="iconClass" aria-hidden="true" />
    <slot />
  </span>
</template>
