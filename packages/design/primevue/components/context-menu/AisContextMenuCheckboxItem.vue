<script setup lang="ts">
// The package's ContextMenuCheckboxItem: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuCheckboxItem from '../dropdown-menu/AisDropdownMenuCheckboxItem.vue'
</script>

<template>
  <AisDropdownMenuCheckboxItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuCheckboxItem>
</template>
