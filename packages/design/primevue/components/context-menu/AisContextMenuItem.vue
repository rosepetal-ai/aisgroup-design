<script setup lang="ts">
// The package's ContextMenuItem: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuItem from '../dropdown-menu/AisDropdownMenuItem.vue'
</script>

<template>
  <AisDropdownMenuItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuItem>
</template>
