<script setup lang="ts">
// The package's Tooltip: the name of an icon-only control, shown on hover and on keyboard focus.
import { computed, ref } from 'vue'
import { uid } from '../overlay'
import { provideTooltip, useTooltipProvider } from './context'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; delayDuration?: number; disabled?: boolean }>(), { open: undefined, defaultOpen: false, delayDuration: undefined, disabled: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const provider = useTooltipProvider(null)
const inner = ref(props.defaultOpen)
const open = computed(() => !props.disabled && (props.open ?? inner.value))
const state = ref<'closed' | 'delayed-open' | 'instant-open'>(props.defaultOpen ? 'instant-open' : 'closed')
let timer: ReturnType<typeof setTimeout> | undefined
const set = (v: boolean) => {
  inner.value = v
  emit('update:open', v)
}
const delay = () => props.delayDuration ?? provider?.delayDuration.value ?? 0
provideTooltip({
  open,
  state,
  trigger: ref(),
  contentId: uid('ais-tooltip'),
  delay,
  show: (delayed) => {
    clearTimeout(timer)
    const go = () => {
      state.value = delayed ? 'delayed-open' : 'instant-open'
      set(true)
    }
    if (delayed && delay() > 0) timer = setTimeout(go, delay())
    else go()
  },
  hide: () => {
    clearTimeout(timer)
    state.value = 'closed'
    set(false)
  },
})
</script>

<template>
  <slot :open="open" />
</template>
