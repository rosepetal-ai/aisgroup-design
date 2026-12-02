<script setup lang="ts">
// The package's Checkbox on PrimeVue's Checkbox: a 16 px box, checked in the primary colour with a check, or a minus
// when `modelValue` is 'indeterminate'. v-model is a boolean (or 'indeterminate'); with `value` inside a list it
// takes part in that list as PrimeVue's does.
import Checkbox from 'primevue/checkbox'
import { computed, ref, useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  modelValue?: boolean | 'indeterminate' | null
  defaultValue?: boolean | 'indeterminate'
  disabled?: boolean
  value?: unknown
  name?: string
  required?: boolean
  id?: string
  class?: HTMLAttributes['class']
}>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const attrs = useAttrs()

const inner = ref(props.defaultValue ?? false)
const state = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
function update(value: boolean) {
  inner.value = value
  emit('update:modelValue', value)
}
// the input takes the focus, so it takes the tab order too; an indeterminate box keeps its primary border when focused, as ours
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !/^aria-label|^tabindex$/.test(k))))
</script>

<template>
  <Checkbox
    unstyled
    binary
    :model-value="state === true"
    :indeterminate="state === 'indeterminate'"
    :disabled="disabled"
    :name="name"
    :required="required"
    :input-id="id"
    :aria-label="attrs['aria-label'] as string | undefined"
    :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
    :pt="{
      root: {
        ...rootAttrs,
        'data-slot': 'checkbox',
        'data-state': state === 'indeterminate' ? 'indeterminate' : state ? 'checked' : 'unchecked',
        'data-disabled': disabled ? '' : undefined,
        class: cn(
          'border-ais-input dark:bg-ais-input/30 data-checked:bg-ais-primary data-checked:text-ais-primary-foreground dark:data-checked:bg-ais-primary data-checked:border-ais-primary data-[state=indeterminate]:bg-ais-primary dark:data-[state=indeterminate]:bg-ais-primary data-[state=indeterminate]:text-ais-primary-foreground data-[state=indeterminate]:border-ais-primary has-[input[aria-invalid=true]]:border-ais-destructive dark:has-[input[aria-invalid=true]]:border-ais-destructive/50 not-data-[state=indeterminate]:has-[input:focus-visible]:border-ais-ring has-[input:focus-visible]:ring-ais-ring/15 has-[input[aria-invalid=true]]:ring-ais-destructive/20 dark:has-[input[aria-invalid=true]]:ring-ais-destructive/40 flex size-4 items-center justify-center rounded-sm border shadow-xs transition-shadow group-has-disabled/field:opacity-50 has-[input:focus-visible]:ring-3 has-[input[aria-invalid=true]]:ring-3 peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
          props.class,
        ),
      },
      input: { role: 'checkbox', tabindex: attrs.tabindex as string | undefined, class: 'peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed' },
      box: { 'data-slot': 'checkbox-indicator', class: 'grid place-content-center text-current transition-none [&>:is(svg,.li)]:size-3.5' },
    }"
    @update:model-value="update"
  >
    <template #icon="{ checked, indeterminate }">
      <slot :state="indeterminate ? 'indeterminate' : checked">
        <i v-if="indeterminate" class="li li-minus" aria-hidden="true" />
        <i v-else-if="checked" class="li li-check" aria-hidden="true" />
      </slot>
    </template>
  </Checkbox>
</template>
