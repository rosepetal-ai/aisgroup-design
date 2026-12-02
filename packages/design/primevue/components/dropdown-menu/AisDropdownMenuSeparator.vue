<script setup lang="ts">
// The package's DropdownMenuSeparator, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuSeparator from '../menu/MenuSeparator.vue'
</script>

<template>
  <MenuSeparator><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuSeparator>
</template>
