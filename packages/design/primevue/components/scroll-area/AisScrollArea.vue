<script setup lang="ts">
// The package's ScrollArea: the browser scrolls, its own bar hidden, and AisScrollBar draws ours over the edge while
// the pointer is over the area (reka-ui's type "hover"). A horizontal bar is one more <AisScrollBar
// orientation="horizontal" /> inside it.
import { ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import AisScrollBar from './AisScrollBar.vue'
import { provideScrollArea } from './context'

const props = withDefaults(defineProps<{ type?: 'hover' | 'auto' | 'always' | 'scroll'; dir?: 'ltr' | 'rtl'; scrollHideDelay?: number; class?: HTMLAttributes['class'] }>(), {
  type: 'hover',
  dir: 'ltr',
  scrollHideDelay: 600,
  class: undefined,
})
const root = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const content = ref<HTMLElement>()
const x = ref(false)
const y = ref(false)
provideScrollArea({ root, viewport, content, type: toRef(props, 'type'), dir: toRef(props, 'dir'), hideDelay: toRef(props, 'scrollHideDelay'), x, y })
const C = classes['scroll-area/ScrollArea']
defineExpose({ viewport })
</script>

<template>
  <div
    ref="root"
    data-slot="scroll-area"
    :dir="dir"
    style="position: relative; --reka-scroll-area-corner-width: 0px; --reka-scroll-area-corner-height: 0px"
    :class="cn('relative', props.class)"
  >
    <div
      ref="viewport"
      data-slot="scroll-area-viewport"
      data-ais-scroll-area-viewport
      tabindex="0"
      :style="{ overflowX: x ? 'scroll' : 'hidden', overflowY: y ? 'scroll' : 'hidden' }"
      :class="C[0]"
    >
      <div ref="content" :style="{ minWidth: x ? 'fit-content' : undefined }"><slot /></div>
    </div>
    <AisScrollBar />
  </div>
</template>
