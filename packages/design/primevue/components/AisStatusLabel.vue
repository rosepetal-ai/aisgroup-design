<script setup lang="ts">
// The guide's StatusLabel: an icon in the tone and the word in muted text. Never colour alone or a tinted pill.
// `icon` replaces the tone's icon (a clock for «pending», for instance): a component, as in the package
// (`lucide('clock')`), or a `li li-<name>` class.
import type { Component, HTMLAttributes } from 'vue'
import { cn } from '../../lib/utils'
import { lucide } from './lucide'

export type AisStatusTone = 'success' | 'warning' | 'destructive' | 'info' | 'neutral' | 'running'

const props = withDefaults(defineProps<{ tone?: AisStatusTone; icon?: Component | string; class?: HTMLAttributes['class'] }>(), {
  tone: 'neutral',
  icon: undefined,
  class: undefined,
})

const ICONS: Record<AisStatusTone, Component> = {
  success: lucide('circle-check'),
  warning: lucide('triangle-alert'),
  destructive: lucide('circle-x'),
  info: lucide('info'),
  neutral: lucide('circle'),
  running: lucide('loader-circle'),
}
const TONES: Record<AisStatusTone, string> = {
  success: 'text-ais-success',
  warning: 'text-ais-warning',
  destructive: 'text-ais-destructive',
  info: 'text-ais-info',
  neutral: '',
  running: 'animate-spin motion-reduce:animate-none',
}
</script>

<template>
  <span
    data-slot="status-label"
    :data-tone="tone"
    :class="cn('inline-flex items-center gap-1.5 whitespace-nowrap text-ais-muted-foreground', props.class)"
  >
    <i v-if="typeof icon === 'string'" :class="cn(icon, 'size-4 shrink-0', TONES[tone])" aria-hidden="true" />
    <component :is="icon ?? ICONS[tone]" v-else aria-hidden="true" :class="cn('size-4 shrink-0', TONES[tone])" />
    <slot />
  </span>
</template>
