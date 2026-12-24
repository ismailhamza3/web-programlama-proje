<script setup lang="ts">
usePageSeo({ title: 'Kullanım Koşulları', description: 'NOVA kullanım koşulları (örnek metin).' })
</script>

<template>
  <div class="container-page space-y-6 py-6">
    <Breadcrumb :items="[{ label: 'Kullanım Koşulları' }]" />
    <article class="card max-w-3xl space-y-4 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
      <h1 class="text-3xl font-extrabold text-ink-900">Kullanım Koşulları</h1>
      <p>Bu site bir ders projesidir. Burada listelenen ürünler, markalar ve fiyatlar kurgusaldır; gerçek bir satın alma işlemi yapılamaz.</p>
      <h2 class="pt-2 text-lg font-bold text-ink-900">Genel</h2>
      <p>Siteyi kullanarak bu örnek koşulları kabul etmiş sayılırsınız. İçerik önceden haber verilmeksizin değiştirilebilir.</p>
      <h2 class="pt-2 text-lg font-bold text-ink-900">Sorumluluk</h2>
      <p>Proje eğitim amaçlıdır; ödeme, kargo ve sipariş adımları simülasyondur.</p>
    </article>
  </div>
</template>
