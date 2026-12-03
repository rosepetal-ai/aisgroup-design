<script setup lang="ts">
// The package's TopBar: a 52 px bar in the brand blue (the dark card in dark mode). The brand logo on the left
// (#logo, the Rosepetal or AIS logo by `brand`), the app's navigation after it (the default slot, after a divider
// when `full`) and the actions on the right (#actions). `full` spans the window with 16 px sides, as an app's bar;
// without it the bar's content follows the page width. Its text Buttons take the `topbar` variant through the
// `ais-topbar` class of theme/tokens.css. #brand and #nav are the earlier names of #logo and the default slot.
import { AisSeparator } from './separator'
import AisBrandLogo from './AisBrandLogo.vue'

defineProps<{ full?: boolean; brand?: 'rosepetal' | 'ais' }>()
</script>

<template>
  <header data-slot="top-bar" class="ais-topbar flex h-13 shrink-0 bg-ais-topbar text-ais-topbar-foreground">
    <div class="flex h-full min-w-0 items-center" :class="full ? 'w-full gap-4 px-4' : 'mx-auto w-(--page-width,calc(100%-2rem)) gap-2'">
      <div class="flex h-full min-w-0 items-center" :class="full ? 'gap-3' : 'gap-2'">
        <slot name="logo"><slot name="brand"><AisBrandLogo :brand="brand" :class="!full && 'mr-4'" /></slot></slot>
        <AisSeparator v-if="full && ($slots.default || $slots.nav)" orientation="vertical" class="hidden h-5 self-center bg-ais-topbar-foreground/20 md:block" />
        <slot><slot name="nav" /></slot>
      </div>
      <div class="ml-auto flex h-full shrink-0 items-center" :class="full ? 'gap-1' : 'gap-3 pl-3'">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>
