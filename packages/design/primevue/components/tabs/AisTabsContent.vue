<script setup lang="ts">
// One tab's content: PrimeVue's TabPanel through as-child, as ours always in the page and hidden while its tab is not
// active; its content is there only while active, unless forceMount or the Tabs' unmountOnHide is false.
import TabPanel from 'primevue/tabpanel'
import { inject, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { Primitive, type PrimitiveProps } from '../primitive'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<PrimitiveProps & { value: string | number; forceMount?: boolean; class?: HTMLAttributes['class'] }>(), { as: 'div', class: undefined })
const tabs = inject<{ orientation?: string; lazy?: boolean }>('$pcTabs')
</script>

<template>
  <TabPanel unstyled as-child :value="value">
    <template #default="{ active, a11yAttrs }">
      <Primitive
        :as="as"
        :as-child="asChild"
        v-bind="{ ...a11yAttrs, ...$attrs }"
        :hidden="!(active || forceMount) || undefined"
        data-slot="tabs-content"
        :data-state="active ? 'active' : 'inactive'"
        :data-orientation="tabs?.orientation ?? 'horizontal'"
        :class="cn(classes['tabs/TabsContent'][0], props.class)"
      >
        <slot v-if="active || forceMount || !tabs?.lazy" />
      </Primitive>
    </template>
  </TabPanel>
</template>
