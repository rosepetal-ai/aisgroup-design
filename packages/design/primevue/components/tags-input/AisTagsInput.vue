<script setup lang="ts">
// The package's TagsInput: free values as tags in one box. Enter (or the delimiter, a comma by default) adds one,
// Backspace or the cross removes it; Left and Right pick a tag. `max`, `duplicate`, `add-on-paste`, `add-on-blur` and
// `add-on-tab` as ours; `convert-value` turns the text into an object tag.
import { computed, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideTagsInput, same } from './context'

const props = withDefaults(
  defineProps<{
    modelValue?: unknown[] | null
    defaultValue?: unknown[]
    addOnPaste?: boolean
    addOnBlur?: boolean
    addOnTab?: boolean
    duplicate?: boolean
    disabled?: boolean
    delimiter?: string | RegExp
    max?: number
    id?: string
    dir?: 'ltr' | 'rtl'
    name?: string
    required?: boolean
    convertValue?: (value: string) => unknown
    displayValue?: (value: any) => string
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: () => [], delimiter: ',', max: 0, dir: 'ltr', displayValue: (v: any) => v.toString(), class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown[]]; addTag: [value: unknown]; removeTag: [value: unknown]; invalid: [value: unknown] }>()
const inner = ref<unknown[]>([...props.defaultValue])
const values = computed(() => (Array.isArray(props.modelValue) ? [...props.modelValue] : props.modelValue === undefined ? [...inner.value] : []))
const set = (v: unknown[]) => {
  inner.value = v
  emit('update:modelValue', v)
}
const root = ref<HTMLElement>()
const selected = ref<HTMLElement>()
const invalid = ref(false)
const focused = ref(false)

function add(text: string) {
  const list = values.value
  if ((typeof list[0] === 'object' || typeof props.defaultValue[0] === 'object') && list.length && typeof props.convertValue !== 'function')
    throw new Error('You must provide a `convertValue` function when using objects as values.')
  const value = props.convertValue ? props.convertValue(text) : text
  if (props.max && list.length >= props.max) {
    emit('invalid', value)
    return false
  }
  if (props.duplicate || !list.includes(value)) {
    set([...list, value])
    emit('addTag', value)
    return true
  }
  invalid.value = true
  emit('invalid', value)
  return false
}
function remove(index: number) {
  if (index === -1) return
  const value = values.value[index]
  set(values.value.filter((_, i) => i !== index))
  emit('removeTag', value)
}
// the tags in the order they show, as reka-ui's collection
const registry = new Map<HTMLElement, { value: unknown; disabled: () => boolean }>()
const tags = () => [...registry.keys()].filter((t) => !registry.get(t)!.disabled()).sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
function onInputKey(e: KeyboardEvent) {
  if (e.isComposing) return
  const t = e.target as HTMLInputElement
  const list = tags()
  if (!list.length) return
  const last = list.at(-1)
  const caretAtStart = t.selectionStart === 0 && t.selectionEnd === 0
  switch (e.key) {
    case 'Delete':
    case 'Backspace':
      if (!caretAtStart) break
      if (selected.value) {
        const at = list.indexOf(selected.value)
        remove(values.value.findIndex((v) => same(v, registry.get(selected.value!)?.value)))
        selected.value = selected.value === last ? list.at(at - 1) : list.at(at + 1)
        e.preventDefault()
      } else if (e.key === 'Backspace') {
        selected.value = last
        e.preventDefault()
      }
      break
    case 'Home':
    case 'End':
    case 'ArrowRight':
    case 'ArrowLeft': {
      if (!caretAtStart) break
      const right = (e.key === 'ArrowRight' && props.dir === 'ltr') || (e.key === 'ArrowLeft' && props.dir === 'rtl')
      if (!right && !selected.value) {
        selected.value = last
        e.preventDefault()
      } else if (right && last && selected.value === last) {
        selected.value = undefined
        e.preventDefault()
      } else if (selected.value) {
        const at = list.indexOf(selected.value)
        const to = e.key === 'Home' ? 0 : e.key === 'End' ? list.length - 1 : Math.min(Math.max(at + (right ? 1 : -1), 0), list.length - 1)
        selected.value = list[to]
        e.preventDefault()
      }
      break
    }
    case 'ArrowUp':
    case 'ArrowDown':
      if (selected.value) e.preventDefault()
      break
    default:
      selected.value = undefined
  }
}
provideTagsInput({
  values,
  add,
  remove,
  onInputKey,
  root,
  tags: registry,
  selected,
  invalid,
  addOnPaste: computed(() => !!props.addOnPaste),
  addOnBlur: computed(() => !!props.addOnBlur),
  addOnTab: computed(() => !!props.addOnTab),
  delimiter: toRef(props, 'delimiter'),
  disabled: computed(() => !!props.disabled),
  id: toRef(props, 'id'),
  displayValue: props.displayValue,
})
const C = classes['tags-input/TagsInput']
</script>

<template>
  <div
    ref="root"
    :dir="dir"
    :data-invalid="invalid ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-focused="focused ? '' : undefined"
    :class="cn(...C, props.class)"
    @focusin="focused = true"
    @focusout="focused = root?.contains($event.relatedTarget as Node) ?? false"
  >
    <slot :model-value="values" />
    <input v-if="name" type="hidden" :name="name" :value="values" :required="required" :disabled="disabled" />
  </div>
</template>
