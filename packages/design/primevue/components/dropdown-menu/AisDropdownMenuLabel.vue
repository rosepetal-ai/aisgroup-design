<script setup lang="ts">
// The package's DropdownMenuLabel, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuLabel from '../menu/MenuLabel.vue'
</script>

<template>
  <MenuLabel><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuLabel>
</template>
