<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ListboxRoot on the kit: the selection (toggle behaviour), the highlighted option and the keys.
import { computed, nextTick, ref, toRef, watch } from 'vue'
import { compare, provideListbox } from './context'

const props = withDefaults(
  defineProps<{ modelValue?: unknown; defaultValue?: unknown; multiple?: boolean; orientation?: 'vertical' | 'horizontal'; dir?: 'ltr' | 'rtl'; disabled?: boolean; highlightOnHover?: boolean; loop?: boolean; by?: string | ((a: any, b: any) => boolean); name?: string; required?: boolean; as?: string | Component; rootRef?: (el: HTMLElement) => void }>(),
  { modelValue: undefined, defaultValue: undefined, orientation: 'vertical', dir: 'ltr', as: 'div', by: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; highlight: [payload: { ref: HTMLElement; value: unknown } | undefined]; entryFocus: [e: CustomEvent]; leave: [e: Event] }>()
const inner = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : undefined))
const model = computed({
  get: () => (props.modelValue === undefined ? inner.value : props.modelValue),
  set: (v) => {
    inner.value = v
    emit('update:modelValue', v)
  },
})
const user = ref(false)
function select(value: unknown) {
  user.value = true
  if (props.multiple) {
    const list = Array.isArray(model.value) ? [...model.value] : []
    const at = list.findIndex((v) => compare(v, value, props.by))
    if (at === -1) list.push(value)
    else list.splice(at, 1)
    model.value = list
  } else model.value = compare(model.value, value, props.by) ? undefined : value
  setTimeout(() => (user.value = false), 1)
}
const items = new Map<HTMLElement, unknown>()
const ordered = () => [...items.keys()].filter((el) => el.isConnected).sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
const enabled = () => ordered().filter((el) => el.dataset.disabled !== '')
const highlighted = ref<HTMLElement | null>(null)
const previous = ref<HTMLElement | null>(null)
const focusable = ref(true)
const composing = ref(false)
function highlight(el: HTMLElement | null | undefined, scroll = true, focus?: boolean) {
  if (!el) return
  highlighted.value = el
  if (focus ?? focusable.value) el.focus()
  if (scroll) el.scrollIntoView({ block: 'nearest' })
  emit('highlight', { ref: el, value: items.get(el) })
}
function onEnter(e: Event) {
  const entry = new CustomEvent('listbox.entryFocus', { bubbles: false, cancelable: true })
  e.currentTarget?.dispatchEvent(entry)
  emit('entryFocus', entry)
  if (entry.defaultPrevented) return
  highlight(previous.value ?? enabled()[0])
}
function onLeave(e: Event) {
  if (highlighted.value?.isConnected) previous.value = highlighted.value
  highlighted.value = null
  emit('leave', e)
}
const intents: Record<string, 'prev' | 'next' | 'first' | 'last'> = { ArrowLeft: 'prev', ArrowUp: 'prev', ArrowRight: 'next', ArrowDown: 'next', PageUp: 'first', Home: 'first', PageDown: 'last', End: 'last' }
function onKeyNav(e: KeyboardEvent) {
  let key = e.key
  if (props.dir === 'rtl') key = key === 'ArrowLeft' ? 'ArrowRight' : key === 'ArrowRight' ? 'ArrowLeft' : key
  if (props.orientation === 'vertical' && (key === 'ArrowLeft' || key === 'ArrowRight')) return
  if (props.orientation === 'horizontal' && (key === 'ArrowUp' || key === 'ArrowDown')) return
  const intent = intents[key]
  if (!intent) return
  let list = enabled()
  if (highlighted.value) {
    if (intent === 'last') list.reverse()
    else if (intent === 'prev' || intent === 'next') {
      if (intent === 'prev') list.reverse()
      const at = list.indexOf(highlighted.value)
      list = props.loop && at === list.length - 1 ? list.slice(0, 1) : list.slice(at + 1)
    }
  }
  if (list.length) highlight(list[!highlighted.value && intent === 'prev' ? list.length - 1 : 0])
}
function onKeyEnter(e: KeyboardEvent) {
  if (!highlighted.value?.isConnected || e.ctrlKey || e.metaKey || e.altKey) return
  e.preventDefault()
  e.stopPropagation()
  if (!composing.value) highlighted.value.click()
}
let typed = ''
let typedAt = 0
function onTypeAhead(e: KeyboardEvent) {
  if (!focusable.value) return
  if ((e.ctrlKey || e.metaKey || e.altKey) && e.key === 'a' && props.multiple) {
    model.value = ordered().map((el) => items.get(el))
    e.preventDefault()
    highlight(ordered().at(-1))
    return
  }
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return
  const now = Date.now()
  typed = now - typedAt > 1000 ? e.key : typed + e.key
  typedAt = now
  const list = enabled()
  const at = highlighted.value ? list.indexOf(highlighted.value) : -1
  const after = [...list.slice(at + 1), ...list.slice(0, at + 1)]
  highlight(after.find((el) => el.textContent?.trim().toLowerCase().startsWith(typed.toLowerCase())))
}
const highlightFirst = () => nextTick(() => onKeyNav(new KeyboardEvent('keydown', { key: 'PageUp' })))
// a selection set from outside highlights its option, as reka-ui's
let mounted = false
watch(
  model,
  () => {
    if (user.value) return
    const scroll = mounted
    mounted = true
    nextTick(() => nextTick(() => {
      const list = enabled()
      const el = list.find((i) => i.dataset.state === 'checked') ?? list[0]
      if (el) highlight(el, scroll, scroll ? undefined : false)
    }))
  },
  { immediate: true, deep: true },
)
const root = ref<HTMLElement>()
watch(root, (el) => el && props.rootRef?.(el))
async function onFocusOut(e: FocusEvent) {
  const target = (e.relatedTarget || e.target) as Node
  await nextTick()
  if (highlighted.value && root.value && !root.value.contains(target)) onLeave(e)
}
provideListbox({ model, select, multiple: computed(() => !!props.multiple), orientation: toRef(props, 'orientation'), dir: toRef(props, 'dir'), disabled: computed(() => !!props.disabled), highlightOnHover: computed(() => !!props.highlightOnHover), focusable, highlighted, items, by: props.by, highlight, onEnter, onLeave, onKeyNav, onKeyEnter, onTypeAhead, highlightFirst, composing })
defineExpose({ highlight, highlightedElement: highlighted, highlightFirstItem: highlightFirst, highlightItem: (v: unknown) => highlight(ordered().find((el) => compare(items.get(el), v, props.by))) })
</script>

<template>
  <component :is="as" ref="root" :dir="dir" :data-disabled="disabled ? '' : undefined" @pointerleave="onLeave" @focusout="onFocusOut">
    <slot :model-value="model" />
    <input v-if="name" type="hidden" :name="name" :value="model" :disabled="disabled" :required="required" />
  </component>
</template>
