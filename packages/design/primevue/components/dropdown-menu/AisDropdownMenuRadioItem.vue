<script setup lang="ts">
// The package's DropdownMenuRadioItem, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuRadioItem from '../menu/MenuRadioItem.vue'
</script>

<template>
  <MenuRadioItem><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuRadioItem>
</template>
