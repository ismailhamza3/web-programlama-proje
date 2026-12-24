<script setup lang="ts">
usePageSeo({ title: 'İade ve Değişim', description: 'İade ve değişim koşulları (örnek metin).' })

const steps = [
  { n: 1, t: 'Talep oluşturun', d: 'Hesabım > Siparişlerim bölümünden ilgili siparişi seçin.' },
  { n: 2, t: 'Ürünü paketleyin', d: 'Ürünü orijinal ambalajıyla, tüm aksesuarlarıyla birlikte hazırlayın.' },
  { n: 3, t: 'Kargoya verin', d: 'Anlaşmalı kargo ile ücretsiz gönderin.' },
  { n: 4, t: 'Ücret iadesi', d: 'Ürün kontrolünden sonra tutar ödeme yönteminize iade edilir.' },
]
</script>

<template>
  <div class="container-page space-y-8 py-6">
    <Breadcrumb :items="[{ label: 'İade ve Değişim' }]" />
    <header>
      <h1 class="text-3xl font-extrabold">İade ve Değişim</h1>
      <p class="mt-1 text-slate-500">Teslimattan itibaren 14 gün içinde koşulsuz iade hakkınız vardır.</p>
    </header>
    <ol class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <li v-for="s in steps" :key="s.n" class="rounded-2xl bg-white p-5 shadow-card">
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 font-bold text-white">{{ s.n }}</span>
        <h2 class="mt-3 font-bold">{{ s.t }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ s.d }}</p>
      </li>
    </ol>
  </div>
</template>
