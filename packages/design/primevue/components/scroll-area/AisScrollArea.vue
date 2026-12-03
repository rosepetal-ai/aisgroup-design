<script setup lang="ts">
// The package's ScrollArea on PrimeVue's ScrollPanel (unstyled): its root is our area, its content our viewport (the
// browser scrolls it, its own bar hidden) and its bars are our thumbs, 7 px at the edge, shown while the pointer is
// over the area (`type` hover, as ours; always and auto keep them shown). It scrolls across only with an
// <AisScrollBar orientation="horizontal" /> inside it, as ours. The bars leave the tab order to the viewport.
import ScrollPanel from 'primevue/scrollpanel'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts } from '../collect'

const props = withDefaults(defineProps<{ type?: 'hover' | 'auto' | 'always' | 'scroll'; dir?: 'ltr' | 'rtl'; scrollHideDelay?: number; class?: HTMLAttributes['class'] }>(), {
  type: 'hover',
  dir: 'ltr',
  scrollHideDelay: 600,
  class: undefined,
})
const parts = provideParts()
const bar = (orientation: 'vertical' | 'horizontal') => parts.value.find((p) => (p.props.orientation ?? 'vertical') === orientation)
const across = computed(() => !!bar('horizontal'))
const panel = ref<{ $refs: { content: HTMLElement } }>()
const shown = computed(() => (props.type === 'always' || props.type === 'auto' ? 'opacity-100' : 'opacity-0 group-hover/scroll-area:opacity-100'))
const thumb = (orientation: 'vertical' | 'horizontal') => ({
  tabindex: -1,
  'data-slot': 'scroll-area-thumb',
  'data-orientation': orientation,
  style: { transitionDelay: `${props.scrollHideDelay}ms` },
  class: cn(
    classes['scroll-area/ScrollBar'][1],
    'absolute! z-10 transition-opacity group-hover/scroll-area:delay-0! data-[p-scrollpanel-hidden=true]:hidden',
    orientation === 'vertical' ? 'end-px! w-[7px]' : 'bottom-px! h-[7px]',
    shown.value,
    bar(orientation)?.props.class,
  ),
})
defineExpose({ viewport: computed(() => panel.value?.$refs.content) })
</script>

<template>
  <ScrollPanel
    ref="panel"
    unstyled
    data-slot="scroll-area"
    :dir="dir"
    :class="cn('group/scroll-area relative', props.class)"
    :pt="{
      contentContainer: { class: 'size-full overflow-hidden rounded-[inherit]' },
      content: {
        'data-slot': 'scroll-area-viewport',
        tabindex: 0,
        class: cn(classes['scroll-area/ScrollArea'][0], 'overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', across ? 'overflow-x-auto' : 'overflow-x-hidden'),
      },
      bary: thumb('vertical'),
      barx: thumb('horizontal'),
    }"
  >
    <div :style="{ minWidth: across ? 'fit-content' : undefined }"><slot /></div>
  </ScrollPanel>
</template>
