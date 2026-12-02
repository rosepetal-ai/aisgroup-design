<script setup lang="ts">
// The package's DropdownMenuSub, on the kit's shared menu (components/menu): the same props, events and slots.
import MenuSub from '../menu/MenuSub.vue'
</script>

<template>
  <MenuSub><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuSub>
</template>
