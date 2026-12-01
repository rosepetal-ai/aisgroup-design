<script setup lang="ts">
// One choice of AisRadioGroup on PrimeVue's RadioButton (its input): a 16 px circle, filled in the primary colour
// with a dot when chosen.
import RadioButton from 'primevue/radiobutton'
import { computed, useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { useRadioGroup } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ value: unknown; disabled?: boolean; id?: string; required?: boolean; class?: HTMLAttributes['class'] }>()
const group = useRadioGroup()
const attrs = useAttrs()
const checked = computed(() => group.value.value === props.value)
const off = computed(() => props.disabled || group.disabled.value)
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !/^aria-label/.test(k))))
</script>

<template>
  <span
    v-bind="rootAttrs"
    data-slot="radio-group-item"
    :data-state="checked ? 'checked' : 'unchecked'"
    :data-disabled="off ? '' : undefined"
    :class="
      cn(
        'border-ais-input dark:bg-ais-input/30 data-checked:bg-ais-primary data-checked:text-ais-primary-foreground dark:data-checked:bg-ais-primary data-checked:border-ais-primary has-[input[aria-invalid=true]]:border-ais-destructive has-[input:focus-visible]:border-ais-ring has-[input:focus-visible]:ring-ais-ring/15 has-[input[aria-invalid=true]]:ring-ais-destructive/20 dark:has-[input[aria-invalid=true]]:ring-ais-destructive/40 dark:has-[input[aria-invalid=true]]:border-ais-destructive/50 flex size-4 rounded-full has-[input:focus-visible]:ring-3 has-[input[aria-invalid=true]]:ring-3 group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        props.class,
      )
    "
  >
    <RadioButton
      unstyled
      :model-value="group.value.value"
      :value="value"
      :name="group.name.value"
      :disabled="off"
      :required="required || group.required.value"
      :input-id="id"
      :aria-label="attrs['aria-label'] as string | undefined"
      :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
      :pt="{
        root: { class: 'contents' },
        input: { class: 'absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none rounded-full opacity-0 disabled:cursor-not-allowed' },
        box: { class: 'hidden' },
      }"
      @update:model-value="group.update"
    />
    <span v-if="checked" data-slot="radio-group-indicator" class="flex size-4 items-center justify-center">
      <slot>
        <i class="li li-circle [mask:none] [-webkit-mask:none] bg-ais-primary-foreground absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
      </slot>
    </span>
  </span>
</template>
