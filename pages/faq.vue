<script setup lang="ts">
usePageSeo({ title: 'Sıkça Sorulan Sorular', description: 'Sipariş, kargo, iade ve ödeme hakkında sık sorulan sorular.' })

const faqs = [
  { q: 'Siparişim ne zaman kargoya verilir?', a: 'Stokta bulunan ürünler, ödeme onayından sonra aynı gün veya en geç bir sonraki iş günü kargoya teslim edilir.' },
  { q: 'Ücretsiz kargo koşulu nedir?', a: '5.000 ₺ ve üzeri sepetlerde standart kargo ücretsizdir. Hızlı kargo ve mağazadan teslim seçenekleri ayrıca ücretlendirilir.' },
  { q: 'Ürünü nasıl iade edebilirim?', a: 'Teslim tarihinden itibaren 14 gün içinde, ürünün kullanılmamış ve orijinal ambalajında olması koşuluyla iade talebi oluşturabilirsiniz.' },
  { q: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', a: 'Bu örnek projede yalnızca kart ödemesi simüle edilir. Gerçek bir ödeme alınmaz ve kart bilgileri saklanmaz.' },
  { q: 'Garanti süresi ne kadar?', a: 'Tüm ürünlerde iki yıl resmi garanti bulunmaktadır.' },
  { q: 'Siparişimi iptal edebilir miyim?', a: 'Durumu “Hazırlanıyor” olan siparişleri Hesabım > Siparişlerim sayfasından iptal edebilirsiniz.' },
]
</script>

<template>
  <div class="container-page space-y-6 py-6">
    <Breadcrumb :items="[{ label: 'Sıkça Sorulan Sorular' }]" />
    <header>
      <h1 class="text-3xl font-extrabold">Sıkça Sorulan Sorular</h1>
      <p class="mt-1 text-slate-500">Aradığınızı bulamazsanız <NuxtLink to="/contact" class="link">bize ulaşın</NuxtLink>.</p>
    </header>
    <div class="max-w-3xl space-y-3">
      <AccordionItem v-for="f in faqs" :key="f.q" :title="f.q">{{ f.a }}</AccordionItem>
    </div>
  </div>
</template>
