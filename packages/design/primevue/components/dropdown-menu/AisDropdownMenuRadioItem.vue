<script setup lang="ts">
// The package's DropdownMenuRadioItem, on the kit's shared menu (components/menu): the same props, events and slots.
import { useAttrs } from 'vue'
import MenuRadioItem from '../menu/MenuRadioItem.vue'

defineOptions({ inheritAttrs: false })
// its value and the rest arrive as attributes
const attrs = useAttrs() as { value: unknown }
</script>

<template>
  <MenuRadioItem v-bind="attrs"><template v-for="(_, name) in $slots" #[name]="scope"><slot :name="name" v-bind="scope ?? {}" /></template></MenuRadioItem>
</template>
