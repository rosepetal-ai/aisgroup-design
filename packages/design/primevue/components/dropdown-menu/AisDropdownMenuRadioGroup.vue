<script setup lang="ts">
// The package's DropdownMenuRadioGroup, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuRadioGroup from '../menu/MenuRadioGroup.vue'
</script>

<template>
  <MenuRadioGroup><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuRadioGroup>
</template>
