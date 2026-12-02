<script setup lang="ts">
// The package's BrandLogo: Rosepetal's app signs with its wordmark; AIS software with the app mark, the white Λ at
// 24 px (guide, Logos: App marks). The same image files as ours.
import aisMark from '../../blocks/ais-mark-white.svg'
import rosepetal from '../../blocks/rosepetal.svg'

withDefaults(defineProps<{ brand?: 'rosepetal' | 'ais' }>(), { brand: 'rosepetal' })
</script>

<template>
  <img v-if="brand === 'ais'" :src="aisMark" alt="AIS Group" class="h-6 w-auto shrink-0">
  <img v-else :src="rosepetal" alt="Rosepetal" class="h-6 w-auto object-contain">
</template>
