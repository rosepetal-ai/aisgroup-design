<script setup lang="ts">
// The tab row: PrimeVue's TabList, whose wrappers are display: contents and whose list (role tablist) is ours, with
// the variant's classes. Its active bar is hidden: the line variant draws its own under the active tab. `loop` is
// false unless set, as ours (Vue's boolean default on ours' prop): the arrows stop at the ends of the row.
import TabList from 'primevue/tablist'
import { inject, provide, toRef, useAttrs, type HTMLAttributes } from 'vue'
import type { TabsListVariants } from '.'
import { cn } from '../../../lib/utils'
import { tabsListVariants } from '.'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ loop?: boolean; class?: HTMLAttributes['class']; variant?: TabsListVariants['variant'] }>(), { loop: false, class: undefined, variant: 'default' })
const tabs = inject<{ orientation?: string }>('$pcTabs')
const attrs = useAttrs()
provide('aisTabsLoop', toRef(props, 'loop'))
</script>

<template>
  <TabList
    unstyled
    :pt="{
      root: { class: 'contents' },
      content: { class: 'contents' },
      tabList: { ...attrs, 'data-slot': 'tabs-list', 'data-variant': variant, 'data-orientation': tabs?.orientation ?? 'horizontal', class: cn(tabsListVariants({ variant }), props.class) },
      activeBar: { class: 'hidden' },
    }"
  >
    <slot />
  </TabList>
</template>
