<script setup lang="ts">
// The package's FileUpload on PrimeVue's FileUpload (unstyled, advanced, no upload of its own): its root and content
// are display: contents, its content takes the drop and its input the choice, and our dashed drop zone (built from
// Empty) sits in its content slot. PrimeVue checks the type (`accept`) and the size (`maxSize`, in bytes); each pick
// emits the files it takes (`files`) and the ones it rejects with the reason (`reject`), and PrimeVue's list is
// emptied again: the app keeps the list and shows it with AisFileUploadItem.
import FileUpload from 'primevue/fileupload'
import { ref, type HTMLAttributes } from 'vue'
import type { FileRejection } from '.'
import { cn } from '../../../lib/utils'
import { AisButton } from '../button'
import { AisEmpty, AisEmptyContent, AisEmptyDescription, AisEmptyHeader, AisEmptyMedia, AisEmptyTitle } from '../empty'
import { lucide } from '../lucide'
import { acceptsFile } from '.'

const UploadIcon = lucide('upload')
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ accept?: string; multiple?: boolean; maxSize?: number; disabled?: boolean; label?: string; description?: string; buttonLabel?: string; class?: HTMLAttributes['class'] }>(),
  { accept: undefined, maxSize: undefined, label: 'Drag files here', description: undefined, buttonLabel: 'Choose files', class: undefined },
)
const emit = defineEmits<{ files: [files: File[]]; reject: [rejections: FileRejection[]] }>()
const upload = ref<{ choose: () => void; clear: () => void }>()
const dragging = ref(false)
const open = () => !props.disabled && upload.value?.choose()

function onSelect(e: { originalEvent: Event & { dataTransfer?: DataTransfer | null; target: EventTarget | null }; files: File[] }) {
  dragging.value = false
  const picked = [...((e.originalEvent.dataTransfer ?? (e.originalEvent.target as HTMLInputElement | null))?.files ?? [])]
  const taken = [...e.files]
  const rejected: FileRejection[] = picked.filter((f) => !taken.includes(f)).map((file) => ({ file, reason: acceptsFile(file, props.accept) ? 'size' : 'type' }))
  upload.value?.clear()
  if (taken.length) emit('files', taken)
  if (rejected.length) emit('reject', rejected)
}
function leave(e: DragEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) dragging.value = false
}
</script>

<template>
  <FileUpload
    ref="upload"
    unstyled
    mode="advanced"
    custom-upload
    :show-upload-button="false"
    :show-cancel-button="false"
    :accept="accept"
    :multiple="multiple"
    :max-file-size="maxSize"
    :disabled="disabled"
    :pt="{
      root: { class: 'contents' },
      input: { class: 'sr-only', tabindex: -1, 'aria-hidden': 'true' },
      header: { class: 'hidden' },
      content: { class: 'contents' },
    }"
    @select="onSelect"
  >
    <template #header />
    <template #content>
      <AisEmpty
        v-bind="$attrs"
        data-slot="file-upload"
        :data-dragging="dragging || undefined"
        :data-disabled="disabled || undefined"
        :class="cn('border p-8 transition-colors data-dragging:border-ais-ring data-dragging:bg-ais-muted data-disabled:opacity-50', props.class)"
        @dragenter="dragging = !disabled"
        @dragleave="leave"
        @drop="dragging = false"
      >
        <slot :open="open" :dragging="dragging">
          <AisEmptyHeader>
            <AisEmptyMedia><UploadIcon class="size-6 text-ais-muted-foreground" /></AisEmptyMedia>
            <AisEmptyTitle class="text-base">{{ label }}</AisEmptyTitle>
            <AisEmptyDescription v-if="description">{{ description }}</AisEmptyDescription>
          </AisEmptyHeader>
          <AisEmptyContent>
            <AisButton variant="outline" :disabled="disabled" @click="open">{{ buttonLabel }}</AisButton>
          </AisEmptyContent>
        </slot>
      </AisEmpty>
    </template>
  </FileUpload>
</template>
