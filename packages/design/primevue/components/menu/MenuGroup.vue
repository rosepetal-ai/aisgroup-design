<script setup lang="ts">
// Menu items that belong together.
import { useMenu } from './context'

const menu = useMenu()
</script>

<template>
  <div role="group" :data-slot="`${menu.kind}-group`"><slot /></div>
</template>
