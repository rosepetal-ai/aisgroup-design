<script setup lang="ts">
// The package's LoginPage block on PrimeVue. A brand panel on the left on wide screens (logo, title and subtitle over
// #panel-art, which defaults to the animated inspection grid with its pause button), and on the right the controls
// (#controls), the mark for screens without the panel (#mark), the title and the form. The default form (email,
// password, remember) is made of PrimeVue's InputText, Password, Checkbox, Message and Button and emits `submit`;
// an app can give its own in #form (a Google sign-in, for instance). Every text is a prop, so the app passes it
// already translated: the form labels default to English as in the block, titles, footer and logo to nothing.
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Password from 'primevue/password'
import AisInspectionGrid from './AisInspectionGrid.vue'

const props = withDefaults(
  defineProps<{
    panel?: boolean
    panelTitle?: string
    panelSubtitle?: string
    title?: string
    subtitle?: string
    emailLabel?: string
    emailPlaceholder?: string
    passwordLabel?: string
    rememberLabel?: string
    showRemember?: boolean
    submitLabel?: string
    submittingLabel?: string
    footer?: string
    playLabel?: string
    pauseLabel?: string
    loading?: boolean
    error?: { title: string; text: string } | null
    passwordInvalid?: boolean
    logo?: string
    logoAlt?: string
    logoClass?: string
  }>(),
  {
    panel: true,
    panelTitle: '',
    panelSubtitle: '',
    title: '',
    subtitle: '',
    emailLabel: 'Email',
    emailPlaceholder: 'name@company.com',
    passwordLabel: 'Password',
    rememberLabel: 'Remember',
    showRemember: true,
    submitLabel: 'Log in',
    submittingLabel: 'Signing in...',
    footer: '',
    playLabel: 'Play animation',
    pauseLabel: 'Pause animation',
    loading: false,
    error: null,
    passwordInvalid: false,
    logo: '',
    logoAlt: '',
    logoClass: 'h-auto w-44',
  }
)
const emit = defineEmits<{ submit: [] }>()

const email = defineModel<string>('email', { default: '' })
const password = defineModel<string>('password', { default: '' })
const remember = defineModel<boolean>('remember', { default: true })

const paused = ref(false)
const canSubmit = computed(() => !props.loading && !!email.value.trim() && !!password.value)
</script>

<template>
  <div
    data-slot="login-page"
    class="relative grid min-h-svh bg-ais-background text-ais-foreground"
    :class="panel && 'lg:grid-cols-2'"
  >
    <div
      v-if="panel"
      class="relative hidden h-full flex-col overflow-hidden bg-ais-brand text-ais-brand-foreground lg:flex"
    >
      <slot name="panel-art"><AisInspectionGrid :paused="paused" /></slot>
      <div v-if="logo" class="relative p-10">
        <img :src="logo" :alt="logoAlt" :class="logoClass" />
      </div>
      <div class="relative mt-auto flex max-w-lg flex-col gap-4 p-10 pb-9">
        <h1 v-if="panelTitle" class="text-4xl leading-tight font-medium text-balance">{{ panelTitle }}</h1>
        <p v-if="panelSubtitle" class="text-lg text-ais-brand-foreground/70">{{ panelSubtitle }}</p>
      </div>
    </div>

    <div class="relative flex flex-col">
      <header class="flex justify-end p-6">
        <div class="-mr-2 flex items-center gap-1"><slot name="controls" /></div>
      </header>
      <main class="flex flex-1 flex-col items-center justify-center px-6 py-6">
        <div class="flex w-full max-w-sm flex-col gap-7">
          <div v-if="title || subtitle || $slots.mark" class="flex flex-col items-center gap-3 text-center">
            <slot name="mark" />
            <component :is="panel ? 'h2' : 'h1'" v-if="title" class="text-4xl font-medium text-ais-foreground">{{ title }}</component>
            <p v-if="subtitle" class="text-sm text-ais-muted-foreground">{{ subtitle }}</p>
          </div>

          <slot name="form">
            <form class="flex flex-col gap-6" @submit.prevent="canSubmit && emit('submit')">
              <Message v-if="error" severity="error" icon="li li-circle-alert">
                <p class="font-medium">{{ error.title }}</p>
                <p>{{ error.text }}</p>
              </Message>

              <div class="flex flex-col gap-4">
                <div class="flex flex-col gap-2" :class="loading && 'opacity-50'">
                  <label for="ais-login-email" class="text-sm font-medium">{{ emailLabel }}</label>
                  <InputText
                    id="ais-login-email"
                    v-model="email"
                    type="email"
                    autocomplete="username"
                    size="large"
                    fluid
                    :placeholder="emailPlaceholder"
                    :disabled="loading"
                  />
                </div>
                <div class="flex flex-col gap-2" :class="loading && 'opacity-50'">
                  <label for="ais-login-password" class="text-sm font-medium">{{ passwordLabel }}</label>
                  <Password
                    v-model="password"
                    input-id="ais-login-password"
                    toggle-mask
                    :feedback="false"
                    fluid
                    size="large"
                    autocomplete="current-password"
                    :disabled="loading"
                    :invalid="passwordInvalid"
                  />
                </div>
                <div v-if="showRemember" class="flex items-center gap-2" :class="loading && 'opacity-50'">
                  <Checkbox v-model="remember" input-id="ais-login-remember" binary :disabled="loading" />
                  <label for="ais-login-remember" class="text-sm">{{ rememberLabel }}</label>
                </div>
              </div>

              <Button
                type="submit"
                size="large"
                fluid
                :loading="loading"
                :label="loading ? submittingLabel : submitLabel"
                :disabled="!canSubmit"
              />

              <p v-if="$slots.legal" class="text-center text-sm text-ais-muted-foreground"><slot name="legal" /></p>
            </form>
          </slot>
        </div>
      </main>

      <footer class="relative flex justify-center px-6 pb-6 text-sm text-ais-muted-foreground">
        <slot name="footer"><p v-if="footer">{{ footer }}</p></slot>
        <Button
          v-if="panel && !$slots['panel-art']"
          text
          severity="secondary"
          size="small"
          class="absolute right-4 bottom-4 hidden lg:inline-flex lg:motion-reduce:hidden"
          :icon="paused ? 'li li-play' : 'li li-pause'"
          :label="paused ? playLabel : pauseLabel"
          :aria-pressed="paused"
          @click="paused = !paused"
        />
      </footer>
    </div>
  </div>
</template>
