<script setup lang="ts">
// The row of tabs on PrimeVue's TabList: `variant` default (a segmented track), line or nav (a view's section menu).
import TabList from 'primevue/tablist'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { tabsListVariants, type TabsListVariants } from '.'

const props = withDefaults(defineProps<{ variant?: TabsListVariants['variant']; loop?: boolean; class?: HTMLAttributes['class'] }>(), { variant: 'default', loop: true, class: undefined })
</script>

<template>
  <TabList
    unstyled
    :pt="{
      root: { class: 'contents' },
      content: { class: 'contents' },
      tabList: { 'data-slot': 'tabs-list', 'data-variant': variant, class: cn(tabsListVariants({ variant }), props.class) },
      activeBar: { class: 'hidden' },
    }"
  >
    <slot />
  </TabList>
</template>
