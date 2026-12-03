<script setup lang="ts">
// The package's ContextMenuGroup: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuGroup from '../dropdown-menu/AisDropdownMenuGroup.vue'
</script>

<template>
  <AisDropdownMenuGroup><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuGroup>
</template>
