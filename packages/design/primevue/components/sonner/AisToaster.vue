<script setup lang="ts">
// The package's Toaster (vue-sonner) on PrimeVue's Toast: one in App, bottom right, each notice on the popover surface
// with its icon in the tone, the title, the description and a close cross at the top right; a click on the notice
// closes it. toast() and PrimeVue's useToast().add() both show here.
import Toast from 'primevue/toast'
import { cn } from '../../../lib/utils'
import type { HTMLAttributes } from 'vue'

const props = withDefaults(defineProps<{ class?: HTMLAttributes['class']; closeLabel?: string }>(), { class: undefined, closeLabel: 'Close notification' })

const ICON: Record<string, string> = {
  success: 'li-circle-check',
  info: 'li-info',
  warn: 'li-triangle-alert text-ais-warning',
  error: 'li-octagon-x',
  loading: 'li-loader-2 animate-spin',
}
const icon = (message: { type?: string; severity?: string }) => ICON[message.type === 'loading' ? 'loading' : (message.severity ?? '')]

function closeOnClick(event: MouseEvent, close: () => void) {
  if ((event.target as Element).closest('button, a')) return
  close()
}
</script>

<template>
  <Toast
    unstyled
    position="bottom-right"
    :pt="{
      root: {
        class: cn(
          'toaster group fixed right-4 bottom-4 left-4 w-auto font-[ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe_UI,Roboto,Helvetica_Neue,Arial,Noto_Sans,sans-serif,Apple_Color_Emoji,Segoe_UI_Emoji,Segoe_UI_Symbol,Noto_Color_Emoji] sm:right-6 sm:bottom-6 sm:left-auto sm:w-[356px]',
          props.class,
        ),
        'data-sonner-toaster': '',
      },
      message: { class: 'mt-3.5 first:mt-0' },
      transition: {
        enterFromClass: 'opacity-0 translate-y-full',
        enterActiveClass: 'transition-[transform,opacity] duration-400 motion-reduce:transition-none',
        leaveActiveClass: 'transition-opacity duration-200 motion-reduce:transition-none',
        leaveToClass: 'opacity-0',
      },
    }"
  >
    <template #container="{ message, closeCallback }">
      <div
        data-sonner-toast
        :data-type="message.type ?? message.severity"
        role="status"
        class="relative flex w-full cursor-pointer items-center gap-1.5 rounded-[var(--ais-radius)] border border-ais-border bg-ais-popover p-4 text-[13px] text-ais-popover-foreground shadow-[0px_4px_12px_rgba(0,0,0,0.1)] [overflow-wrap:anywhere]"
        @click="closeOnClick($event, closeCallback)"
      >
        <button
          v-if="message.closable !== false"
          type="button"
          data-close-button
          :aria-label="closeLabel"
          class="absolute top-0 right-0 flex size-5 translate-x-[35%] -translate-y-[35%] cursor-pointer items-center justify-center rounded-full border border-ais-border bg-ais-popover p-0 text-ais-popover-foreground transition-[opacity,background,border-color] duration-200 hover:bg-[color-mix(in_oklab,var(--ais-popover)_90%,transparent)] focus-visible:shadow-[0px_4px_12px_rgba(0,0,0,0.1),0_0_0_2px_rgba(0,0,0,0.2)] focus-visible:outline-none"
          @click="closeCallback"
        >
          <i class="li li-x size-4" aria-hidden="true" />
        </button>
        <div v-if="icon(message)" data-icon class="relative mr-1 -ml-[3px] flex size-4 shrink-0 items-center justify-start">
          <i :class="['li size-4 -ml-px', icon(message)]" aria-hidden="true" />
        </div>
        <div data-content class="flex flex-col gap-0.5">
          <div data-title class="leading-normal font-medium">{{ message.summary }}</div>
          <div v-if="message.detail" data-description class="leading-[1.4] font-normal text-[#3f3f3f] dark:text-[#e8e8e8]">{{ message.detail }}</div>
        </div>
      </div>
    </template>
  </Toast>
</template>
