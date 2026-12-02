<script setup lang="ts">
// The tooltip's content: rendered out of sight and handed, as markup, to the PrimeVue Tooltip on the trigger, which
// draws it inverted (the text colour as its surface), 14 px, above the trigger by default (`side`), with our arrow.
import { onBeforeUnmount, onMounted, ref, useAttrs, watchEffect, type HTMLAttributes } from 'vue'
import { useTooltip, type Side } from './context'

defineOptions({ inheritAttrs: false })
// align and the offsets of ours are taken and left to PrimeVue's placement
const props = withDefaults(defineProps<{ side?: Side; align?: string; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>(), { side: 'top', align: undefined, sideOffset: undefined, alignOffset: undefined, collisionPadding: undefined, class: undefined })
const ctx = useTooltip()
const attrs = useAttrs()
const src = ref<HTMLElement>()
const html = ref('')
let observer: MutationObserver | undefined
onMounted(() => {
  const read = () => (html.value = src.value?.innerHTML ?? '')
  read()
  observer = new MutationObserver(read)
  if (src.value) observer.observe(src.value, { subtree: true, childList: true, characterData: true, attributes: true })
})
onBeforeUnmount(() => observer?.disconnect())
watchEffect(() => (ctx.content.value = { html: html.value, side: props.side, class: props.class, hidden: attrs.hidden !== undefined && attrs.hidden !== false }))
</script>

<template>
  <Teleport to="body">
    <div ref="src" hidden><slot /></div>
  </Teleport>
</template>
