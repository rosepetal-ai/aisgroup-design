<script setup lang="ts">
// The package's DropdownMenuCheckboxItem, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuCheckboxItem from '../menu/MenuCheckboxItem.vue'
</script>

<template>
  <MenuCheckboxItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuCheckboxItem>
</template>
