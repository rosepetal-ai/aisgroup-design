<script setup lang="ts">
// The package's ContextMenuContent: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuContent from '../dropdown-menu/AisDropdownMenuContent.vue'
</script>

<template>
  <AisDropdownMenuContent><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuContent>
</template>
