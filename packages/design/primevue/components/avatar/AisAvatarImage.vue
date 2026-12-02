<script setup lang="ts">
// The picture of AisAvatar, shown once it has loaded.
import { onMounted, watch, type ImgHTMLAttributes } from 'vue'
import { useAvatar } from './context'

const props = defineProps<{ src: string; alt?: string; referrerPolicy?: ImgHTMLAttributes['referrerpolicy']; crossOrigin?: ImgHTMLAttributes['crossorigin'] }>()
const { status } = useAvatar()
function load() {
  if (!props.src) return (status.value = 'error')
  status.value = 'loading'
  const img = new Image()
  img.onload = () => (status.value = 'loaded')
  img.onerror = () => (status.value = 'error')
  img.src = props.src
}
onMounted(load)
watch(() => props.src, load)
</script>

<template>
  <img
    v-if="status === 'loaded'"
    data-slot="avatar-image"
    :src="src"
    :alt="alt"
    :referrerpolicy="referrerPolicy"
    :crossorigin="crossOrigin"
    class="rounded-full aspect-square size-full object-cover"
  />
</template>
