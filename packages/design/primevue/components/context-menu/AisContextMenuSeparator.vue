<script setup lang="ts">
// The package's ContextMenuSeparator: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuSeparator from '../dropdown-menu/AisDropdownMenuSeparator.vue'
</script>

<template>
  <AisDropdownMenuSeparator><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuSeparator>
</template>
