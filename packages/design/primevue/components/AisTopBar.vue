<script setup lang="ts">
// The guide's TopBar on PrimeVue: a 52 px bar in the brand blue (the dark card with a border in dark mode), the brand
// on the left (#brand), the navigation (#nav) after a divider and the actions on the right (#actions). Its text
// Buttons take the `topbar` variant through the `ais-topbar` class of theme/tokens.css.
</script>

<template>
  <header
    data-slot="top-bar"
    class="ais-topbar flex h-13 shrink-0 border-b border-ais-topbar-border bg-ais-topbar text-ais-topbar-foreground"
  >
    <div class="flex h-full w-full min-w-0 items-center gap-4 px-4">
      <div class="flex h-full min-w-0 items-center gap-2">
        <slot name="brand" />
      </div>
      <template v-if="$slots.nav">
        <div class="hidden h-5 w-px self-center bg-ais-topbar-foreground/20 md:block" aria-hidden="true" />
        <nav class="flex h-full min-w-0 items-center">
          <slot name="nav" />
        </nav>
      </template>
      <div class="ml-auto flex h-full shrink-0 items-center gap-1.5">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>
