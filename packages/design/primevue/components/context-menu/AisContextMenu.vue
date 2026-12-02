<script setup lang="ts">
// The package's ContextMenu: an object's actions on right-click, with the open state its trigger and content share.
import { ref } from 'vue'
import { provideMenu } from '../menu/context'
import { uid } from '../overlay'

const props = withDefaults(defineProps<{ modal?: boolean }>(), { modal: true })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const open = ref(false)
provideMenu({
  kind: 'context-menu',
  open,
  setOpen: (v) => ((open.value = v), emit('update:open', v)),
  trigger: ref(),
  contentId: uid('ais-context-menu'),
  viaKeyboard: ref(false),
})
void props
</script>

<template>
  <slot :open="open" />
</template>
