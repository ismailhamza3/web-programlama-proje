<script setup lang="ts">
import { email as emailRule, minLength, required } from '~/utils/validators'

usePageSeo({ title: 'İletişim', description: 'NOVA müşteri hizmetleri ile iletişime geçin.' })

const toast = useToast()
const form = useFormValidation(
  { name: '', email: '', message: '' },
  { name: [required('Ad soyad')], email: [required('E-posta'), emailRule], message: [required('Mesaj'), minLength(10, 'Mesaj')] },
)
const sent = ref(false)

function submit() {
  if (!form.validate()) return
  sent.value = true
  toast.success('Mesajınız alındı (simülasyon)')
  form.reset()
}

const channels = [
  { icon: 'mail', label: 'E-posta', value: 'destek@nova.local' },
  { icon: 'phone', label: 'Telefon', value: '0 850 000 00 00' },
  { icon: 'clock', label: 'Çalışma saatleri', value: 'Hafta içi 09:00 – 18:00' },
]
</script>

<template>
  <div class="container-page space-y-6 py-6">
    <Breadcrumb :items="[{ label: 'İletişim' }]" />
    <h1 class="text-3xl font-extrabold">İletişim</h1>

    <div class="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form class="space-y-4 rounded-2xl bg-white p-6 shadow-card" novalidate @submit.prevent="submit">
        <AppAlert v-if="sent" kind="success">Mesajınız için teşekkürler. En kısa sürede dönüş yapacağız.</AppAlert>
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField label="Ad soyad" for="c-name" :error="form.errorOf('name')" required>
            <AppInput id="c-name" v-model="form.values.name" autocomplete="name" :invalid="!!form.errorOf('name')" @blur="form.touch('name')" />
          </FormField>
          <FormField label="E-posta" for="c-email" :error="form.errorOf('email')" required>
            <AppInput id="c-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errorOf('email')" @blur="form.touch('email')" />
          </FormField>
        </div>
        <FormField label="Mesajınız" for="c-msg" :error="form.errorOf('message')" required>
          <AppTextarea id="c-msg" v-model="form.values.message" :rows="6" :invalid="!!form.errorOf('message')" @blur="form.touch('message')" />
        </FormField>
        <AppButton type="submit" size="lg">Gönder</AppButton>
      </form>

      <ul class="space-y-4">
        <li v-for="c in channels" :key="c.label" class="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card">
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><AppIcon :name="c.icon" :size="22" /></span>
          <div><p class="text-xs text-slate-500">{{ c.label }}</p><p class="font-bold">{{ c.value }}</p></div>
        </li>
      </ul>
    </div>
  </div>
</template>
