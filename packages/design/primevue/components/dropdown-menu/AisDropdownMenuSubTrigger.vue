<script setup lang="ts">
// The package's DropdownMenuSubTrigger, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuSubTrigger from '../menu/MenuSubTrigger.vue'
</script>

<template>
  <MenuSubTrigger><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuSubTrigger>
</template>
