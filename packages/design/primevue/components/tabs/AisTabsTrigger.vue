<script setup lang="ts">
// One tab on PrimeVue's Tab: muted text, the open one on the track's raised surface (default) or underlined (line).
import Tab from 'primevue/tab'
import { inject, computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ value: string | number; disabled?: boolean; class?: HTMLAttributes['class'] }>()
const tabs = inject<{ d_value?: string | number } | undefined>('$pcTabs', undefined)
const active = computed(() => tabs?.d_value === props.value)
</script>

<template>
  <Tab
    unstyled
    :value="value"
    :disabled="disabled"
    :pt="{
      root: {
        'data-slot': 'tabs-trigger',
        'data-state': active ? 'active' : 'inactive',
        'data-orientation': 'horizontal',
        'data-disabled': disabled ? '' : undefined,
        class: cn(...classes['tabs/TabsTrigger'], props.class),
      },
    }"
  >
    <slot />
  </Tab>
</template>
