<script setup lang="ts">
import { email as emailRule, matches, minLength, required, strongPassword } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Kayıt Ol', noindex: true })

const { register } = useAuth()

// Açık dönüş tipi, `form` ile kural arasındaki döngüsel tip çıkarımını kırar (strict mod)
const getPassword = (): string => form.values.password

const form = useFormValidation(
  { name: '', email: '', password: '', confirm: '' },
  {
    name: [required('Ad soyad'), minLength(3, 'Ad soyad')],
    email: [required('E-posta'), emailRule],
    password: [required('Şifre'), strongPassword],
    confirm: [required('Şifre tekrarı'), matches(getPassword, 'Şifreler eşleşmiyor')],
  },
)
const loading = ref(false)
const serverError = ref('')

async function submit() {
  serverError.value = ''
  if (!form.validate()) return
  loading.value = true
  const err = await register(form.values.name.trim(), form.values.email.trim(), form.values.password)
  loading.value = false
  if (err) serverError.value = err
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-extrabold">Hesap Oluştur</h1>
    <p class="mb-6 mt-1 text-sm text-slate-500">Birkaç saniyede üye olun, hızlıca alışverişe başlayın.</p>

    <form class="space-y-4" novalidate @submit.prevent="submit">
      <AppAlert v-if="serverError" kind="error">{{ serverError }}</AppAlert>
      <FormField label="Ad soyad" for="r-name" :error="form.errorOf('name')" required>
        <AppInput id="r-name" v-model="form.values.name" autocomplete="name" :invalid="!!form.errorOf('name')" @blur="form.touch('name')" />
      </FormField>
      <FormField label="E-posta" for="r-email" :error="form.errorOf('email')" required>
        <AppInput id="r-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errorOf('email')" @blur="form.touch('email')" />
      </FormField>
      <FormField label="Şifre" for="r-pass" :error="form.errorOf('password')" hint="En az 8 karakter, harf ve rakam" required>
        <AppInput id="r-pass" v-model="form.values.password" type="password" autocomplete="new-password" :invalid="!!form.errorOf('password')" @blur="form.touch('password')" />
      </FormField>
      <FormField label="Şifre tekrarı" for="r-conf" :error="form.errorOf('confirm')" required>
        <AppInput id="r-conf" v-model="form.values.confirm" type="password" autocomplete="new-password" :invalid="!!form.errorOf('confirm')" @blur="form.touch('confirm')" />
      </FormField>
      <AppButton type="submit" block size="lg" :loading="loading">Kayıt Ol</AppButton>
    </form>

    <p class="mt-6 text-center text-sm text-slate-600">Zaten hesabınız var mı? <NuxtLink to="/login" class="link font-semibold">Giriş yapın</NuxtLink></p>
  </div>
</template>
