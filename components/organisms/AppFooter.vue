<script setup lang="ts">
import { email as emailRule, required } from '~/utils/validators'

const catalog = useCatalogStore()
const toast = useToast()
const form = useFormValidation({ email: '' }, { email: [required('E-posta'), emailRule] })
const sent = ref(false)

function subscribe() {
  if (!form.validate()) return
  sent.value = true
  toast.success('Bültene kaydoldunuz (simülasyon)')
  form.reset()
}

const columns = [
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/about' },
      { label: 'İletişim', to: '/contact' },
      { label: 'Kampanyalar', to: '/campaigns' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Sıkça Sorulan Sorular', to: '/faq' },
      { label: 'İade ve Değişim', to: '/returns' },
      { label: 'Siparişlerim', to: '/account/orders' },
    ],
  },
  {
    title: 'Yasal',
    links: [
      { label: 'Gizlilik Politikası', to: '/privacy' },
      { label: 'Kullanım Koşulları', to: '/terms' },
    ],
  },
]
</script>

<template>
  <footer class="mt-16 bg-ink-900 text-slate-300">
    <div class="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-6">
      <div class="space-y-4 lg:col-span-2">
        <AppLogo light />
        <p class="max-w-sm text-sm text-slate-400">Bilgisayar, monitör, telefon ve oyuncu ekipmanlarında örnek bir e-ticaret deneyimi.</p>
        <form class="max-w-sm" novalidate @submit.prevent="subscribe">
          <label for="newsletter" class="mb-1.5 block text-sm font-semibold text-white">Fırsatlardan haberdar olun</label>
          <div class="flex gap-2">
            <AppInput
              id="newsletter"
              v-model="form.values.email"
              type="email"
              placeholder="E-posta adresiniz"
              autocomplete="email"
              :invalid="!!form.errorOf('email')"
              @blur="form.touch('email')"
            />
            <AppButton type="submit" variant="secondary">Kaydol</AppButton>
          </div>
          <p v-if="form.errorOf('email')" class="mt-1 text-xs text-red-300" role="alert">{{ form.errorOf('email') }}</p>
          <p v-else-if="sent" class="mt-1 text-xs text-emerald-300">Teşekkürler! Kaydınız alındı.</p>
        </form>
      </div>

      <div>
        <h3 class="mb-3 text-sm font-bold text-white">Kategoriler</h3>
        <ul class="space-y-2 text-sm">
          <li v-for="c in catalog.categories.slice(0, 6)" :key="c.id">
            <NuxtLink :to="`/category/${c.slug}`" class="hover:text-white">{{ c.name }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div v-for="col in columns" :key="col.title">
        <h3 class="mb-3 text-sm font-bold text-white">{{ col.title }}</h3>
        <ul class="space-y-2 text-sm">
          <li v-for="l in col.links" :key="l.to"><NuxtLink :to="l.to" class="hover:text-white">{{ l.label }}</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-page flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>Eğitim amaçlı öğrenci projesidir; hiçbir gerçek markayla bağlantısı yoktur.</p>
        <p>Bu site yalnızca eğitim amaçlı bir ders projesidir; gerçek bir mağaza değildir, ödeme ve kargo simüle edilir.</p>
      </div>
    </div>
  </footer>
</template>
