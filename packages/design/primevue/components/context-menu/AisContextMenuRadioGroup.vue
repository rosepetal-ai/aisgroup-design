<script setup lang="ts">
// The package's ContextMenuRadioGroup: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuRadioGroup from '../dropdown-menu/AisDropdownMenuRadioGroup.vue'
</script>

<template>
  <AisDropdownMenuRadioGroup><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuRadioGroup>
</template>
