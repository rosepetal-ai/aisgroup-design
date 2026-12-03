import type { Ref } from 'vue'
import { createContext } from '../primitive'

export type AvatarStatus = 'idle' | 'loading' | 'loaded' | 'error'
export const [useAvatar, provideAvatar] = createContext<{ status: Ref<AvatarStatus> }>('AisAvatar')
