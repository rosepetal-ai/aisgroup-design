<script setup lang="ts">
// Closes the sheet: a button, or with as-child the one element in its slot.
import AisDialogClose from '../dialog/AisDialogClose.vue'
import type { PrimitiveProps } from '../primitive'

defineProps<PrimitiveProps>()
</script>

<template>
  <AisDialogClose :as="as" :as-child="asChild" slot-name="sheet-close"><slot /></AisDialogClose>
</template>
