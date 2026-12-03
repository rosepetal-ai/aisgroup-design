<script setup>
// Each example in its own section, as the guide shows it; ?ex=<id>/<file> shows one.
const props = defineProps({ examples: { type: Object, required: true } })
const only = new URLSearchParams(location.search).get('ex')
const list = Object.entries(props.examples)
  .map(([file, component]) => ({ id: file.split('/').slice(-2).join('/').replace(/\.vue$/, ''), component }))
  .filter((e) => !only || e.id === only)
  .sort((a, b) => a.id.localeCompare(b.id))
</script>

<template>
  <main class="flex flex-col">
    <section v-for="e in list" :key="e.id" :data-ex="e.id" class="flex min-h-24 flex-wrap items-center justify-center gap-4 p-6">
      <component :is="e.component" />
    </section>
  </main>
</template>
