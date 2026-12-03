<script setup lang="ts">
// The package's Avatar on PrimeVue's Avatar: a 32 px circle (24 px `size="sm"`, 40 px `size="lg"`) with a fine ring.
// AisAvatarImage shows once it loads; AisAvatarFallback (the initials) shows until then, or when it fails.
import Avatar from 'primevue/avatar'
import { ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { avatarVariants, type AvatarVariants } from '.'
import { provideAvatar, type AvatarStatus } from './context'

const props = defineProps<{ size?: AvatarVariants['size']; class?: HTMLAttributes['class'] }>()
provideAvatar({ status: ref<AvatarStatus>('idle') })
</script>

<template>
  <Avatar
    unstyled
    :pt="{ root: { 'data-slot': 'avatar', 'data-size': size ?? 'default', class: cn(avatarVariants({ size }), props.class) } }"
  >
    <slot />
  </Avatar>
</template>
