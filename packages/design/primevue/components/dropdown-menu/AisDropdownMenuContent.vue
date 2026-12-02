<script setup lang="ts">
// The package's DropdownMenuContent, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuContent from '../menu/MenuContent.vue'
</script>

<template>
  <MenuContent><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuContent>
</template>
