<script setup lang="ts">
// reka-ui's ListboxGroup: role group, labelled by its ListboxGroupLabel.
import { useId } from '../primitive'
import { provideListboxGroup } from './context'

withDefaults(defineProps<{ as?: string }>(), { as: 'div' })
const id = useId(undefined, 'ais-listbox-group')
provideListboxGroup({ id })
</script>

<template>
  <component :is="as" role="group" :aria-labelledby="id"><slot /></component>
</template>
