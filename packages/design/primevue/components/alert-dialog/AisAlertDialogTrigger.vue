<script setup lang="ts">
// Opens the alert dialog: a button, or with as-child the one element in its slot.
import AisDialogTrigger from '../dialog/AisDialogTrigger.vue'
import type { PrimitiveProps } from '../primitive'

defineProps<PrimitiveProps>()
</script>

<template>
  <AisDialogTrigger :as="as" :as-child="asChild" slot-name="alert-dialog-trigger"><slot /></AisDialogTrigger>
</template>
