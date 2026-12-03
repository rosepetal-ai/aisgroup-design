<script setup lang="ts">
// The package's ContextMenuLabel: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuLabel from '../dropdown-menu/AisDropdownMenuLabel.vue'
</script>

<template>
  <AisDropdownMenuLabel><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuLabel>
</template>
