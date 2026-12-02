<script setup lang="ts">
// The package's DropdownMenuItem, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuItem from '../menu/MenuItem.vue'
</script>

<template>
  <MenuItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuItem>
</template>
