<script setup lang="ts">
// The package's ContextMenuSubTrigger: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuSubTrigger from '../dropdown-menu/AisDropdownMenuSubTrigger.vue'
</script>

<template>
  <AisDropdownMenuSubTrigger><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuSubTrigger>
</template>
