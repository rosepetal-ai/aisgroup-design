<script setup lang="ts">
// The package's DropdownMenuGroup, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuGroup from '../menu/MenuGroup.vue'
</script>

<template>
  <MenuGroup><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuGroup>
</template>
