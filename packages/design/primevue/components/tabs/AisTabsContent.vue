<script setup lang="ts">
// The view of one tab on PrimeVue's TabPanel, shown while its tab is open.
import TabPanel from 'primevue/tabpanel'
import { computed, inject, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ value: string | number; forceMount?: boolean; class?: HTMLAttributes['class'] }>()
const tabs = inject<{ d_value?: string | number } | undefined>('$pcTabs', undefined)
const active = computed(() => tabs?.d_value === props.value)
</script>

<template>
  <TabPanel
    unstyled
    :value="value"
    :pt="{ root: { 'data-slot': 'tabs-content', 'data-state': active ? 'active' : 'inactive', 'data-orientation': 'horizontal', class: cn(classes['tabs/TabsContent'][0], props.class) } }"
  >
    <slot />
  </TabPanel>
</template>
