<script setup lang="ts">
// The package's DropdownMenuSubContent, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuSubContent from '../menu/MenuSubContent.vue'
</script>

<template>
  <MenuSubContent><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuSubContent>
</template>
