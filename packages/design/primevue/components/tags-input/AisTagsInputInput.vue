<script setup lang="ts">
// The text box after the tags: Enter or the delimiter adds what is typed; Backspace at its start picks the last tag.
import { nextTick, onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useTagsInput } from './context'

const props = defineProps<{ placeholder?: string; autoFocus?: boolean; maxLength?: number; class?: HTMLAttributes['class'] }>()
const ctx = useTagsInput()
const el = ref<HTMLInputElement>()
const composing = ref(false)
const C = classes['tags-input/TagsInputInput']
onMounted(() => setTimeout(() => props.autoFocus && el.value?.focus(), 1))

function onBlur(e: FocusEvent) {
  ctx.selected.value = undefined
  if (!ctx.addOnBlur.value) return
  const t = e.target as HTMLInputElement
  const controlled = t.getAttribute('aria-controls')
  if (controlled && (e.relatedTarget as Element | null)?.closest(`#${CSS.escape(controlled)}`)) return
  if (t.value && ctx.add(t.value)) t.value = ''
}
// reka-ui adds after the other handlers had their say: one that prevented the key keeps the text
async function addFrom(e: KeyboardEvent, enter: boolean) {
  if (composing.value) return
  let prevented = e.defaultPrevented
  const prevent = e.preventDefault.bind(e)
  e.preventDefault = () => {
    prevented = true
    prevent()
  }
  const t = e.target as HTMLInputElement
  if (enter && t.value && !prevented) prevent()
  await nextTick()
  if (prevented || !t.value) return
  if (ctx.add(t.value)) t.value = ''
  prevent()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Enter') addFrom(e, true)
  else if (e.key === 'Tab' && ctx.addOnTab.value) addFrom(e, false)
  if (!composing.value) ctx.onInputKey(e)
}
function onInput(e: InputEvent) {
  if (composing.value) return
  ctx.invalid.value = false
  if (e.data === null) return
  const d = ctx.delimiter.value
  if (d !== e.data && !(d instanceof RegExp && d.test(e.data))) return
  const t = e.target as HTMLInputElement
  t.value = t.value.replace(d, '')
  if (t.value.trim() === '') {
    t.value = ''
    return
  }
  if (ctx.add(t.value)) t.value = ''
}
function onPaste(e: ClipboardEvent) {
  if (!ctx.addOnPaste.value) return
  e.preventDefault()
  const text = e.clipboardData?.getData('text')
  if (!text) return
  if (ctx.delimiter.value) text.split(ctx.delimiter.value).forEach((v) => ctx.add(v))
  else ctx.add(text)
}
</script>

<template>
  <input
    :id="ctx.id.value"
    ref="el"
    type="text"
    autocomplete="off"
    autocorrect="off"
    autocapitalize="off"
    :maxlength="maxLength"
    :placeholder="placeholder"
    :disabled="ctx.disabled.value"
    :data-invalid="ctx.invalid.value ? '' : undefined"
    :class="cn(C[0], props.class)"
    @input="onInput"
    @keydown="onKey"
    @blur="onBlur"
    @paste="onPaste"
    @compositionstart="composing = true"
    @compositionend="composing = false"
  />
</template>
