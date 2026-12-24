<script setup lang="ts">
usePageSeo({ title: 'Hakkımızda', description: 'NOVA hakkında: eğitim amaçlı örnek e-ticaret projesi.' })

const values = [
  { icon: 'shield', title: 'Güven', text: 'Her üründe resmi garanti ve şeffaf fiyatlandırma.' },
  { icon: 'zap', title: 'Hız', text: 'Siparişten kargoya kısa süreli, takip edilebilir teslimat.' },
  { icon: 'headphones', title: 'Destek', text: 'Satış öncesi ve sonrası yanınızda olan uzman ekip.' },
]
</script>

<template>
  <div class="container-page space-y-10 py-6">
    <Breadcrumb :items="[{ label: 'Hakkımızda' }]" />
    <header class="max-w-3xl">
      <h1 class="text-4xl font-extrabold">Teknolojiyi herkes için erişilebilir kılıyoruz</h1>
      <p class="mt-4 text-lg leading-relaxed text-slate-600">
        NOVA; bilgisayar, monitör, telefon ve oyuncu ekipmanlarını tek çatı altında toplayan, Vue 3 ve Nuxt 3 ile geliştirilmiş örnek bir e-ticaret projesidir.
        Burada gördüğünüz markalar, ürünler ve fiyatlar tamamen kurgusaldır.
      </p>
    </header>

    <section class="grid gap-5 md:grid-cols-3">
      <div v-for="v in values" :key="v.title" class="rounded-2xl bg-white p-6 shadow-card">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><AppIcon :name="v.icon" :size="24" /></span>
        <h2 class="mt-4 text-lg font-bold">{{ v.title }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ v.text }}</p>
      </div>
    </section>

    <section class="rounded-3xl bg-ink-900 p-8 text-white sm:p-12">
      <h2 class="text-2xl font-extrabold text-white">Proje hakkında</h2>
      <p class="mt-3 max-w-3xl text-slate-300">
        Bu site; Nuxt 3, TypeScript, Pinia, Tailwind CSS, Atomic Design bileşen yapısı, Express tabanlı yerel JSON API ve Firebase entegrasyonu ile hazırlanmış bir ders projesidir.
        Gerçek bir satış yapılmaz; ödeme ve kargo adımları simüle edilir.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <AppButton to="/" variant="secondary">Alışverişe başla</AppButton>
        <AppButton to="/contact" variant="outline">İletişim</AppButton>
      </div>
    </section>
  </div>
</template>
