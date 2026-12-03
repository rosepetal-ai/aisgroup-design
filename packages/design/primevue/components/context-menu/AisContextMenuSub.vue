<script setup lang="ts">
// The package's ContextMenuSub: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuSub from '../dropdown-menu/AisDropdownMenuSub.vue'
</script>

<template>
  <AisDropdownMenuSub><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuSub>
</template>
