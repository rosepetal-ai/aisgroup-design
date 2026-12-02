<script setup lang="ts">
// reka-ui's ComboboxPortal: the list on the body, in PrimeVue's Portal.
import Portal from 'primevue/portal'
</script>

<template>
  <Portal append-to="body"><slot /></Portal>
</template>
