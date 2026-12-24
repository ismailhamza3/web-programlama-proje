<script setup lang="ts">
import { minLength, phoneTR, required } from '~/utils/validators'

definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Profilim', noindex: true })

const auth = useAuthStore()
const toast = useToast()
const form = useFormValidation(
  { displayName: auth.user?.displayName ?? '', phone: auth.user?.phone ?? '' },
  { displayName: [required('Ad soyad'), minLength(3, 'Ad soyad')], phone: [(v) => (v.trim() === '' ? true : phoneTR(v))] },
)
const saving = ref(false)

watch(
  () => auth.user,
  (u) => {
    if (u) form.reset({ displayName: u.displayName, phone: u.phone })
  },
  { immediate: true },
)

async function submit() {
  if (!form.validate()) return
  saving.value = true
  try {
    await auth.updateProfile({ displayName: form.values.displayName.trim(), phone: form.values.phone.trim() })
    toast.success('Profil güncellendi')
  } catch {
    toast.error('Profil güncellenemedi')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-extrabold">Profilim</h1>
    <form class="grid gap-4 rounded-2xl bg-white p-6 shadow-card sm:grid-cols-2" novalidate @submit.prevent="submit">
      <FormField label="Ad soyad" for="p-name" :error="form.errorOf('displayName')" required>
        <AppInput id="p-name" v-model="form.values.displayName" :invalid="!!form.errorOf('displayName')" @blur="form.touch('displayName')" />
      </FormField>
      <FormField label="E-posta" for="p-email" hint="E-posta adresi değiştirilemez">
        <AppInput id="p-email" :model-value="auth.user?.email ?? ''" disabled />
      </FormField>
      <FormField label="Cep telefonu" for="p-phone" :error="form.errorOf('phone')">
        <AppInput id="p-phone" v-model="form.values.phone" inputmode="tel" placeholder="5XX XXX XX XX" :invalid="!!form.errorOf('phone')" @blur="form.touch('phone')" />
      </FormField>
      <div class="flex items-end justify-end sm:col-span-2"><AppButton type="submit" :loading="saving">Değişiklikleri Kaydet</AppButton></div>
    </form>
  </div>
</template>
