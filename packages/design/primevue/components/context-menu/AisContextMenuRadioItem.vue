<script setup lang="ts">
// The package's ContextMenuRadioItem: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuRadioItem from '../dropdown-menu/AisDropdownMenuRadioItem.vue'
</script>

<template>
  <AisDropdownMenuRadioItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuRadioItem>
</template>
