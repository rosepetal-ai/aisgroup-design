<script setup lang="ts">
// A row of boxes on PrimeVue's InputOtp (unstyled): its root is our group, and its template renders each box as
// PrimeVue's InputText with InputOtp's own listeners (typing moves on, Backspace back, the arrows between the boxes, a
// paste fills them). The boxes are this group's AisPinInputSlot parts.
import InputOtp from 'primevue/inputotp'
import InputText from 'primevue/inputtext'
import { computed, inject, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts } from '../collect'
import { pinInputKey, type PinValue } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const pin = inject(pinInputKey)!
const parts = provideParts()
const start = computed(() => Math.min(...parts.value.map((p) => p.props.index as number)))
const code = computed(() => pin.values.value.slice(start.value, start.value + parts.value.length).map((v) => v ?? '').join(''))
function update(text: string) {
  const v: PinValue = [...pin.values.value]
  v.splice(start.value, parts.value.length, ...[...text].map((ch) => (pin.numeric.value ? +ch : ch)))
  pin.set(v)
}
// after InputOtp's own keys: Home and End go to the ends, and Backspace in an empty box, which InputOtp moves to the
// box before, also clears that box, as ours
function onKeydown(e: KeyboardEvent) {
  const box = e.target as HTMLInputElement
  const boxes = [...(box.closest('[data-slot=pin-input]')?.querySelectorAll<HTMLInputElement>('[data-slot=pin-input-slot]') ?? [])]
  if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault()
    boxes[e.key === 'Home' ? 0 : boxes.length - 1]?.focus()
  } else if (e.key === 'Backspace' && !box.value && boxes.indexOf(box) > 0) {
    const v: PinValue = [...pin.values.value]
    v[boxes.indexOf(box) - 1] = ''
    while (v.length && (v.at(-1) === '' || v.at(-1) === undefined)) v.pop()
    pin.set(v)
  }
}
const select = (e: Event) => setTimeout(() => (e.target as HTMLInputElement).select(), 1)
// PrimeVue types its slot's attrs as a function of the box's index; it gives the box's attrs
type BoxAttrs = { value: string }
</script>

<template>
  <InputOtp
    unstyled
    :model-value="code"
    :length="parts.length"
    :integer-only="pin.numeric.value"
    :mask="pin.mask.value"
    :disabled="pin.disabled.value"
    :pt="{ root: { ...$attrs, 'data-slot': 'pin-input-group', class: cn(classes['pin-input/PinInputGroup'][0], props.class) } }"
    @update:model-value="update"
  >
    <template #default="{ events, attrs, index }">
      <InputText
        unstyled
        :model-value="(attrs as unknown as BoxAttrs).value"
        :id="index === 1 && start === 0 ? pin.id.value : undefined"
        data-slot="pin-input-slot"
        :type="pin.mask.value ? 'password' : 'text'"
        :inputmode="pin.numeric.value ? 'numeric' : 'text'"
        :autocomplete="pin.otp.value && index === 1 ? 'one-time-code' : 'off'"
        :placeholder="pin.placeholder.value"
        :disabled="pin.disabled.value || parts[index - 1]?.props.disabled"
        :class="cn(classes['pin-input/PinInputSlot'][0], parts[index - 1]?.props.class)"
        v-on="events"
        @keydown="onKeydown"
        @click="select"
      />
    </template>
  </InputOtp>
  <slot />
</template>
