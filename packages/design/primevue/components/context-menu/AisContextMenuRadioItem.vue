<script setup lang="ts">
// The package's ContextMenuRadioItem: the DropdownMenu's, on the same PrimeVue menus (props, events and slots pass through).
import AisDropdownMenuRadioItem from '../dropdown-menu/AisDropdownMenuRadioItem.vue'
// `value`, required by the DropdownMenu's, named for the type check (it passes through with the rest)
</script>

<template>
  <AisDropdownMenuRadioItem :value="$attrs.value"><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></AisDropdownMenuRadioItem>
</template>
