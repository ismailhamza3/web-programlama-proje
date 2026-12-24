<script setup lang="ts">
usePageSeo({ title: 'Gizlilik Politikası', description: 'NOVA gizlilik politikası (örnek metin).' })
</script>

<template>
  <div class="container-page space-y-6 py-6">
    <Breadcrumb :items="[{ label: 'Gizlilik Politikası' }]" />
    <article class="card max-w-3xl space-y-4 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
      <h1 class="text-3xl font-extrabold text-ink-900">Gizlilik Politikası</h1>
      <p>Bu metin eğitim amaçlı örnek bir projeye aittir ve hukuki bağlayıcılığı yoktur.</p>
      <h2 class="pt-2 text-lg font-bold text-ink-900">Toplanan veriler</h2>
      <p>Hesap oluştururken ad, e-posta ve isteğe bağlı telefon bilgisi; sipariş verirken teslimat adresi işlenir. Kart numarası ve CVC bilgileri hiçbir yerde saklanmaz.</p>
      <h2 class="pt-2 text-lg font-bold text-ink-900">Verilerin kullanımı</h2>
      <p>Veriler yalnızca sipariş sürecini yürütmek ve hesabınızı yönetmek için kullanılır; üçüncü kişilerle paylaşılmaz.</p>
      <h2 class="pt-2 text-lg font-bold text-ink-900">Tarayıcı depolaması</h2>
      <p>Firebase yapılandırılmadığında oturum, sepet ve sipariş verileri yalnızca kendi tarayıcınızın yerel depolamasında tutulur.</p>
    </article>
  </div>
</template>
