<script setup lang="ts">
import { email as emailRule, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Şifremi Unuttum', noindex: true })

const { resetPassword } = useAuth()
const form = useFormValidation({ email: '' }, { email: [required('E-posta'), emailRule] })
const loading = ref(false)
const done = ref(false)
const serverError = ref('')

async function submit() {
  serverError.value = ''
  if (!form.validate()) return
  loading.value = true
  try {
    await resetPassword(form.values.email.trim())
    done.value = true
  } catch (err) {
    serverError.value = err instanceof Error ? err.message : 'İşlem tamamlanamadı'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-extrabold">Şifremi Unuttum</h1>
    <p class="mb-6 mt-1 text-sm text-slate-500">E-posta adresinizi girin, şifre sıfırlama bağlantısı gönderelim.</p>

    <AppAlert v-if="done" kind="success">Bu adres kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Lütfen e-postanızı kontrol edin.</AppAlert>
    <form v-else class="space-y-4" novalidate @submit.prevent="submit">
      <AppAlert v-if="serverError" kind="error">{{ serverError }}</AppAlert>
      <FormField label="E-posta" for="f-email" :error="form.errorOf('email')" required>
        <AppInput id="f-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errorOf('email')" @blur="form.touch('email')" />
      </FormField>
      <AppButton type="submit" block size="lg" :loading="loading">Bağlantı Gönder</AppButton>
    </form>
    <p class="mt-6 text-center text-sm"><NuxtLink to="/login" class="link font-semibold">Girişe dön</NuxtLink></p>
  </div>
</template>
