<script setup lang="ts">
// The package's ContextMenuSubContent: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuSubContent from '../dropdown-menu/AisDropdownMenuSubContent.vue'
</script>

<template>
  <AisDropdownMenuSubContent><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuSubContent>
</template>
