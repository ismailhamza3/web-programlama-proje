<script setup lang="ts">
import { email as emailRule, required } from '~/utils/validators'

const ui = useUiStore()
const { login } = useAuth()

const form = useFormValidation({ email: '', password: '' }, { email: [required('E-posta'), emailRule], password: [required('Şifre')] })
const loading = ref(false)
const serverError = ref('')

watch(
  () => ui.modal,
  (m) => {
    if (m === 'login') {
      form.reset()
      serverError.value = ''
    }
  },
)

async function submit() {
  serverError.value = ''
  if (!form.validate()) return
  loading.value = true
  const err = await login(form.values.email, form.values.password)
  loading.value = false
  if (err) serverError.value = err
}

function fillDemo() {
  form.values.email = 'test@nova.local'
  form.values.password = 'Test1234'
}
</script>

<template>
  <BaseModal :open="ui.modal === 'login'" title="Giriş Yap" size="sm" @close="ui.closeModal()">
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <AppAlert v-if="serverError" kind="error">{{ serverError }}</AppAlert>
      <FormField label="E-posta" for="lm-email" :error="form.errorOf('email')" required>
        <AppInput id="lm-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errorOf('email')" @blur="form.touch('email')" />
      </FormField>
      <FormField label="Şifre" for="lm-pass" :error="form.errorOf('password')" required>
        <AppInput id="lm-pass" v-model="form.values.password" type="password" autocomplete="current-password" :invalid="!!form.errorOf('password')" @blur="form.touch('password')" />
      </FormField>
      <AppButton type="submit" block :loading="loading">Giriş Yap</AppButton>
      <div class="flex items-center justify-between text-sm">
        <NuxtLink to="/forgot-password" class="link" @click="ui.closeModal()">Şifremi unuttum</NuxtLink>
        <NuxtLink to="/register" class="link" @click="ui.closeModal()">Hesap oluştur</NuxtLink>
      </div>
      <button type="button" class="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500 hover:bg-slate-100" @click="fillDemo">
        Demo hesabı doldur: <strong>test@nova.local</strong> / <strong>Test1234</strong>
      </button>
    </form>
  </BaseModal>
</template>
