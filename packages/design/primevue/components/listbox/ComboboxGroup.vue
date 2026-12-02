<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxGroup: hidden while the search leaves none of its options.
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useId } from '../primitive'
import { provideComboboxGroup, useCombobox } from './combobox'
import ListboxGroup from './ListboxGroup.vue'

withDefaults(defineProps<{ as?: string | Component }>(), { as: 'div' })
const ctx = useCombobox()
const id = useId(undefined, 'ais-combobox-group')
const group = provideComboboxGroup({ id, labelId: '' })
const show = computed(() => ctx.ignoreFilter.value || !ctx.search.value || ctx.filtered.value.groups.has(id))
onMounted(() => !ctx.groups.value.has(id) && ctx.groups.value.set(id, new Set()))
onBeforeUnmount(() => ctx.groups.value.delete(id))
</script>

<template>
  <ListboxGroup :id="id" :as="as" :aria-labelledby="group.labelId || undefined" :hidden="show ? undefined : true"><slot /></ListboxGroup>
</template>
