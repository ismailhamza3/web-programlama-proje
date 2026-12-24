<script setup lang="ts">
import { email as emailRule, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Giriş Yap', noindex: true })

const { login } = useAuth()
const form = useFormValidation({ email: '', password: '' }, { email: [required('E-posta'), emailRule], password: [required('Şifre')] })
const loading = ref(false)
const serverError = ref('')

async function submit() {
  serverError.value = ''
  if (!form.validate()) return
  loading.value = true
  const err = await login(form.values.email, form.values.password, { redirect: true })
  loading.value = false
  if (err) serverError.value = err
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-extrabold">Giriş Yap</h1>
    <p class="mb-6 mt-1 text-sm text-slate-500">Hesabınıza giriş yaparak siparişlerinizi ve favorilerinizi yönetin.</p>

    <form class="space-y-4" novalidate @submit.prevent="submit">
      <AppAlert v-if="serverError" kind="error">{{ serverError }}</AppAlert>
      <FormField label="E-posta" for="l-email" :error="form.errorOf('email')" required>
        <AppInput id="l-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errorOf('email')" @blur="form.touch('email')" />
      </FormField>
      <FormField label="Şifre" for="l-pass" :error="form.errorOf('password')" required>
        <AppInput id="l-pass" v-model="form.values.password" type="password" autocomplete="current-password" :invalid="!!form.errorOf('password')" @blur="form.touch('password')" />
      </FormField>
      <div class="text-right text-sm"><NuxtLink to="/forgot-password" class="link">Şifremi unuttum</NuxtLink></div>
      <AppButton type="submit" block size="lg" :loading="loading">Giriş Yap</AppButton>
    </form>

    <p class="mt-6 text-center text-sm text-slate-600">Hesabınız yok mu? <NuxtLink to="/register" class="link font-semibold">Kayıt olun</NuxtLink></p>
    <p class="mt-4 rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500">Demo hesap: <strong>test@nova.local</strong> / <strong>Test1234</strong></p>
  </div>
</template>
