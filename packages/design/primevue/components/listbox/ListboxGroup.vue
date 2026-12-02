<script setup lang="ts">
// reka-ui's ListboxGroup: role group, labelled by its ListboxGroupLabel.
import { useId } from '../primitive'
import { provideListboxGroup } from './context'

const props = withDefaults(defineProps<{ as?: string; id?: string }>(), { as: 'div', id: undefined })
const id = props.id ?? useId(undefined, 'ais-listbox-group')
provideListboxGroup({ id })
</script>

<template>
  <component :is="as" :id="props.id" role="group" :aria-labelledby="id"><slot /></component>
</template>
